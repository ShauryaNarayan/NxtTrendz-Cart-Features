import {useState, useContext} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import CartContext from '../../context/CartContext'
import './index.css'

const Payment = () => {
  const {cartList} = useContext(CartContext)
  const totalAmount = cartList
    .map(each => each.price * each.quantity)
    .reduce((a, b) => a + b, 0)
  const [selectedPayment, setSelectedPayment] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const handleConfirm = () => {
    if (selectedPayment === 'cod') {
      setShowSuccess(true)
    }
  }

  return (
    <div className='payment-popup-container'>
      <Popup
        modal
        trigger={
          <button type='button' className='checkout-button'>
            Checkout
          </button>
        }
        className='payment-popup'
      >
        {close => (
          <div className='payment-container'>
            {!showSuccess ? (
              <>
                <h1 className='payment-heading'>Payment Options</h1>

                <ul className='payment-options-list'>
                  <li>
                    <input type='radio' id='card' name='payment' disabled />
                    <label htmlFor='card'>Card</label>
                  </li>
                  <li>
                    <input
                      type='radio'
                      id='netbanking'
                      name='payment'
                      disabled
                    />
                    <label htmlFor='netbanking'>Net Banking</label>
                  </li>
                  <li>
                    <input type='radio' id='upi' name='payment' disabled />
                    <label htmlFor='upi'>UPI</label>
                  </li>
                  <li>
                    <input type='radio' id='wallet' name='payment' disabled />
                    <label htmlFor='wallet'>Wallet</label>
                  </li>
                  <li>
                    <input
                      type='radio'
                      id='cod'
                      name='payment'
                      checked={selectedPayment === 'cod'}
                      onChange={() => setSelectedPayment('cod')}
                    />
                    <label htmlFor='cod'>Cash on Delivery</label>
                  </li>
                </ul>

                <div className='summary-section'>
                  <p className='summary-text'>Total Items: {cartList.length}</p>
                  <p className='summary-text'>Total Amount: ₹{totalAmount}</p>
                </div>

                <button
                  type='button'
                  className='confirm-button'
                  disabled={selectedPayment !== 'cod'}
                  onClick={handleConfirm}
                >
                  Confirm Order
                </button>

                <button
                  type='button'
                  className='close-button'
                  onClick={() => close()}
                >
                  Close
                </button>
              </>
            ) : (
              <div className='success-container'>
                <img
                  src='https://assets.ccbp.in/frontend/react-js/nxt-trendz/success-icon.png'
                  alt='success'
                  className='success-icon'
                />
                <h1 className='success-text'>
                  Your order has been placed successfully
                </h1>
                <button
                  type='button'
                  className='close-button'
                  onClick={() => {
                    setShowSuccess(false)
                    close()
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        )}
      </Popup>
    </div>
  )
}

export default Payment
