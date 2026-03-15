import React from "react";
import { useState, useEffect } from "react";
import api from "../../api";
import { FiInfo, FiAlertCircle, FiCheck, FiX } from 'react-icons/fi';


const PaymentModal = ({ payment, onClose }) => {
  const [selectedInstallments, setSelectedInstallments] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  // Load Razorpay script dynamically
  useEffect(() => {
    const loadRazorpayScript = () => {
      return new Promise((resolve) => {
        if (window.Razorpay) {
          setIsScriptLoaded(true);
          resolve(true);
          return;
        }
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => {
          setIsScriptLoaded(true);
          resolve(true);
        };
        script.onerror = () => {
          console.error('Failed to load Razorpay script');
          resolve(false);
        };
        document.body.appendChild(script);
      });
    };
    loadRazorpayScript();
  }, []);

  // Initialize - select the installment that was clicked by default
  useEffect(() => {
    if (payment?.selectedInstallment) {
      setSelectedInstallments([payment.selectedInstallment]);
    }
  }, [payment]);

  // Recalculate total when selected installments change
  useEffect(() => {
    const newTotal = selectedInstallments.reduce((sum, installment) => {
      return sum + parseFloat(installment.balance || installment.total_amount);
    }, 0);
    setTotalAmount(newTotal);
  }, [selectedInstallments]);

  // Handle installment selection
  const handleInstallmentToggle = (installment) => {
    const isSelected = selectedInstallments.some(inst => inst.id === installment.id);
    
    if (isSelected) {
      setSelectedInstallments(selectedInstallments.filter(inst => inst.id !== installment.id));
    } else {
      setSelectedInstallments([...selectedInstallments, installment]);
    }
  };

  // Check if an installment can be selected (has balance due)
  const canSelectInstallment = (installment) => {
    const balance = parseFloat(installment.balance || installment.total_amount);
    const amountPaid = parseFloat(installment.amount_paid || 0);
    return balance > 0 && installment.status !== 'PAID';
  };


    // Handle payment with webhook-based processing
  const handlePayment = async () => {
    try {
      if (!isScriptLoaded) {
        throw new Error('Payment gateway is still initializing. Please try again.');
      }

      if (selectedInstallments.length === 0) {
        alert('Please select at least one installment to pay.');
        return;
      }
      
      setLoading(true);
      setPaymentStatus(null);

      // Prepare payment data
      const paymentData = {
        fee_structure_id: payment.id,
        installments: selectedInstallments.map(inst => ({
          student_fee_id: inst.id,
          amount: parseFloat(inst.balance || inst.total_amount),
          due_date: inst.due_date,
          status: inst.status
        })),
        total_amount: totalAmount,
        structure_data: {
          name: payment.structureName,
          type: payment.structureType,
          total_amount: payment.totalAmount
        }
      };

      console.log('Payment data:', paymentData);

      // Create order with new API structure
      const { data } = await api.post('/payments/api/create-order/', {
        amount: Math.round(totalAmount * 100), // Convert to paise
        currency: 'INR',
        payment_data: paymentData
      });

      // Check new response structure
      if (!data?.success) {
        throw new Error(data?.error || 'Failed to create payment order');
      }

      if (!data.order_id || !data.razorpay_key) {
        throw new Error('Invalid server response - missing order details');
      }

      const options = {
        key: data.razorpay_key,
        amount: data.amount,
        currency: data.currency,
        order_id: data.order_id,
        name: "My LMS",
        description: `Fee Payment - ${payment.structureName}`,
        handler: async (response) => {
          try {
            console.log('Payment successful at Razorpay:', response);
            
            // Show processing status - WEBHOOK will handle the rest
            setPaymentStatus('PROCESSING');
            
            // Start polling for webhook confirmation
            let attempts = 0;
            const maxAttempts = 30; // 30 seconds total (15 * 2 seconds)
            let isProcessed = false;
            
            const pollForWebhookConfirmation = async () => {
              attempts++;
              try {
                console.log(`Polling attempt ${attempts} for order: ${data.order_id}`);
                
                const statusResponse = await api.post('/payments/api/payment-status/', {
                  order_id: data.order_id
                });
                
                if (statusResponse.data.success) {
                  const status = statusResponse.data.status;
                  
                  if (status === 'PAID') {
                    // Webhook has processed the payment successfully
                    isProcessed = true;
                    setPaymentStatus('PAID');
                    alert('✅ Payment Successful! Your fees have been updated.');
                    onClose();
                    setTimeout(() => window.location.reload(), 1000);
                    return;
                  } else if (status === 'CREATED' || status === 'ATTEMPTED') {
                    // Payment captured but webhook hasn't processed yet
                    console.log('Payment captured, waiting for webhook processing...');
                  } else {
                    // Other status (FAILED, etc.)
                    console.log('Payment status:', status);
                  }
                }
                
                // Continue polling if not processed and within limits
                if (!isProcessed && attempts < maxAttempts) {
                  setTimeout(pollForWebhookConfirmation, 2000);
                } else if (!isProcessed) {
                  // Webhook is taking too long, but payment was successful
                  setPaymentStatus('PENDING_CONFIRMATION');
                  alert('✅ Payment received! The system is processing your payment. Your fees will be updated shortly. Page will refresh automatically.');
                  onClose();
                  // Force refresh after delay to ensure updates are visible
                  setTimeout(() => window.location.reload(), 5000);
                }
                
              } catch (pollError) {
                console.error('Polling error:', pollError);
                
                if (attempts < maxAttempts) {
                  setTimeout(pollForWebhookConfirmation, 2000);
                } else {
                  setPaymentStatus('PENDING_CONFIRMATION');
                  alert('✅ Payment completed! Please wait for system confirmation. Page will refresh shortly.');
                  onClose();
                  setTimeout(() => window.location.reload(), 5000);
                }
              }
            };
            
            // Start polling
            pollForWebhookConfirmation();
            
          } catch (error) {
            console.error('Payment handler error:', error);
            // Even if handler has issues, payment was successful at Razorpay
            setPaymentStatus('PENDING_CONFIRMATION');
            alert('✅ Payment completed! Please wait for system processing. Page will refresh shortly.');
            onClose();
            setTimeout(() => window.location.reload(), 5000);
          }
        },
        prefill: {
          name: payment.studentName || "Student",
          email: payment.studentEmail || "student@example.com",
          contact: payment.studentPhone || "9999999999"
        },
        theme: { 
          color: "#2563eb",
          hide_topbar: false
        },
        modal: {
          ondismiss: () => {
            console.log('Payment modal closed by user');
            if (!loading) {
              // User closed the modal - check if payment was made
              setTimeout(async () => {
                try {
                  const statusResponse = await api.post('/payments/api/payment-status/', {
                    order_id: data.order_id
                  });
                  if (statusResponse.data.success && statusResponse.data.status === 'PAID') {
                    alert('✅ Payment was successful! Page will refresh.');
                    setTimeout(() => window.location.reload(), 2000);
                  }
                } catch (error) {
                  console.log('Payment status check after dismiss:', error);
                }
              }, 1000);
            }
          },
          escape: true,
          handleback: true
        },
        retry: {
          enabled: true,
          max_count: 2
        },
        timeout: 900, // 15 minutes
        remember_customer: true,
        notes: {
          student_id: payment.studentId,
          institute_id: payment.instituteId,
          installments: selectedInstallments.length,
          source: 'lms_web_app'
        }
      };

      const rzp = new window.Razorpay(options);
      
      // Add event listeners for better tracking
      rzp.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        setPaymentStatus('FAILED');
        alert(`❌ Payment failed: ${response.error.description || 'Please try again'}`);
      });

      rzp.on('payment.authorized', function (response) {
        console.log('Payment authorized:', response);
      });

      rzp.open();
      
    } catch (error) {
      console.error('Payment initialization error:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Payment failed! Please try again.';
      alert(`❌ ${errorMessage}`);
      
      // Specific handling for common errors
      if (errorMessage.includes('Institute Razorpay account') || errorMessage.includes('bank account')) {
        alert('💡 Please contact the institute administrator to set up payment processing.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Update the checkPaymentStatus function to match
  const checkPaymentStatus = async (orderId) => {
    try {
      const { data } = await api.post('/payments/api/payment-status/', {
        order_id: orderId
      });
      
      if (data.success && data.status === 'PAID') {
        return true;
      }
      return false;
    } catch (error) {
      console.error('Status check failed:', error);
      return false;
    }
  };



  // Select all payable installments
  const handleSelectAll = () => {
    const payableInstallments = payment.studentFees.filter(canSelectInstallment);
    setSelectedInstallments(payableInstallments);
  };

  // Clear all selections
  const handleClearAll = () => {
    setSelectedInstallments([]);
  };

  if (!payment) return null;

  // Calculate fee breakdown (if available from API response)
  const platformFee = totalAmount * 0.025; // 2.5%
  const instituteAmount = totalAmount - platformFee;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 py-6">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b shrink-0">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Pay Fees – {payment.structureName}
            </h3>
            <p className="text-sm text-gray-600 capitalize mt-1">
              {payment.structureType?.replace('_', ' ').toLowerCase()} • 
              Total Structure: ₹{payment.totalAmount?.toLocaleString()}
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700 text-xl p-2 rounded-lg hover:bg-gray-100 transition"
            disabled={loading}
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Payment Status Indicator */}
          {paymentStatus && (
            <div className={`p-4 rounded-lg border ${
              paymentStatus === 'PAID' ? 'bg-green-50 border-green-200 text-green-800' :
              paymentStatus === 'PROCESSING' ? 'bg-blue-50 border-blue-200 text-blue-800' :
              paymentStatus === 'FAILED' ? 'bg-red-50 border-red-200 text-red-800' :
              'bg-yellow-50 border-yellow-200 text-yellow-800'
            }`}>
              <div className="flex items-center space-x-2">
                {paymentStatus === 'PAID' && <FiCheck className="flex-shrink-0" />}
                {paymentStatus === 'PROCESSING' && <FiInfo className="flex-shrink-0" />}
                {paymentStatus === 'FAILED' && <FiAlertCircle className="flex-shrink-0" />}
                <span className="font-medium">
                  {paymentStatus === 'PAID' && 'Payment Successful!'}
                  {paymentStatus === 'PROCESSING' && 'Processing Payment...'}
                  {paymentStatus === 'FAILED' && 'Payment Failed'}
                  {paymentStatus === 'PENDING_CONFIRMATION' && 'Waiting for Confirmation'}
                </span>
              </div>
            </div>
          )}

          {/* Fee Structure Info */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-3 flex items-center">
              <FiInfo className="mr-2" />
              Fee Structure Details
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="font-medium text-blue-700">Type:</span> 
                <div className="text-blue-900 capitalize mt-1">
                  {payment.structureType?.replace('_', ' ').toLowerCase()}
                </div>
              </div>
              <div>
                <span className="font-medium text-blue-700">Total Structure:</span> 
                <div className="text-blue-900 mt-1">₹{payment.totalAmount?.toLocaleString()}</div>
              </div>
              <div>
                <span className="font-medium text-blue-700">Components:</span> 
                <div className="text-blue-900 mt-1">{payment.components?.length || 0}</div>
              </div>
              <div>
                <span className="font-medium text-blue-700">Payable Installments:</span> 
                <div className="text-blue-900 mt-1">
                  {payment.studentFees?.filter(canSelectInstallment).length || 0} available
                </div>
              </div>
            </div>
          </div>

          {/* Installments Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-medium text-gray-800 text-lg">Select Installments to Pay</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Choose one or multiple installments to pay together
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  {selectedInstallments.length} selected
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={handleSelectAll}
                    className="text-sm text-blue-600 hover:text-blue-800 px-3 py-1 border border-blue-200 rounded-lg hover:bg-blue-50 transition"
                  >
                    Select All
                  </button>
                  <button
                    onClick={handleClearAll}
                    className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              {payment.studentFees && payment.studentFees.map((installment) => {
                const isSelected = selectedInstallments.some(inst => inst.id === installment.id);
                const canSelect = canSelectInstallment(installment);
                const balance = parseFloat(installment.balance || installment.total_amount);
                const amountPaid = parseFloat(installment.amount_paid || 0);
                const totalAmount = parseFloat(installment.total_amount);
                const progress = totalAmount > 0 ? (amountPaid / totalAmount) * 100 : 0;
                const isOverdue = new Date(installment.due_date) < new Date();
                
                return (
                  <div
                    key={installment.id}
                    className={`border rounded-lg transition-all duration-200 ${
                      !canSelect 
                        ? 'bg-gray-50 border-gray-300' 
                        : isSelected 
                          ? 'bg-blue-50 border-blue-300 shadow-sm' 
                          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm cursor-pointer'
                    }`}
                    onClick={() => canSelect && handleInstallmentToggle(installment)}
                  >
                    <div className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center flex-wrap gap-2 mb-3">
                            <p className="font-medium text-gray-900">
                              Due on {new Date(installment.due_date).toLocaleDateString('en-IN')}
                            </p>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              installment.status === 'PAID' ? 'bg-green-100 text-green-800' :
                              installment.status === 'PARTIAL' ? 'bg-blue-100 text-blue-800' :
                              isOverdue ? 'bg-red-100 text-red-800' :
                              'bg-orange-100 text-orange-800'
                            }`}>
                              {installment.status === 'PAID' ? 'Paid' :
                               installment.status === 'PARTIAL' ? 'Partial' :
                               isOverdue ? 'Overdue' :
                               'Pending'}
                            </span>
                            {isOverdue && installment.status !== 'PAID' && (
                              <span className="px-2 py-0.5 bg-red-50 text-red-700 rounded text-xs">
                                {Math.floor((new Date() - new Date(installment.due_date)) / (1000 * 60 * 60 * 24))} days overdue
                              </span>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Total:</span>
                              <div className="font-medium">₹{totalAmount.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Paid:</span>
                              <div className="font-medium text-green-600">₹{amountPaid.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Balance:</span>
                              <div className="font-medium text-blue-600">₹{balance.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Progress:</span>
                              <div className="font-medium">{Math.round(progress)}%</div>
                            </div>
                          </div>

                          {/* Progress bar */}
                          {installment.status === 'PARTIAL' && (
                            <div className="mt-3">
                              <div className="flex justify-between text-xs text-gray-600 mb-1">
                                <span>Payment Progress</span>
                                <span>{Math.round(progress)}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${progress}%` }}
                                ></div>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {canSelect && (
                          <div className="ml-4 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleInstallmentToggle(installment)}
                              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fee Breakdown & Total */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Selected Installments Summary */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Selected Installments</h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {selectedInstallments.map((inst) => (
                    <div key={inst.id} className="flex justify-between text-sm py-1 border-b border-blue-100">
                      <span className="text-gray-600">
                        Due {new Date(inst.due_date).toLocaleDateString('en-IN')}
                      </span>
                      <span className="font-medium">
                        ₹{parseFloat(inst.balance || inst.total_amount).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  {selectedInstallments.length === 0 && (
                    <p className="text-gray-500 text-sm italic">No installments selected</p>
                  )}
                </div>
              </div>

              {/* Amount Breakdown */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Payment Breakdown</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Installments Total:</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Platform Fee (2.5%):</span>
                    <span className="text-red-600">-₹{platformFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Amount to Institute:</span>
                    <span className="text-green-600">₹{instituteAmount.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-blue-200 pt-2 mt-2">
                    <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total to Pay:</span>
                      <span>₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex space-x-3 px-6 py-4 border-t bg-gray-50 rounded-b-2xl shrink-0">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition disabled:opacity-50 font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handlePayment}
            disabled={selectedInstallments.length === 0 || loading || totalAmount === 0}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-sm"
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              `Pay ₹${totalAmount.toLocaleString()}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
