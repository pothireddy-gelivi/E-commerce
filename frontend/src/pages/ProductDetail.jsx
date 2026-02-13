import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProductStore } from '../store/productStore'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProduct, currentProduct, addReview } = useProductStore()
  const { addToCart } = useCartStore()
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [review, setReview] = useState({ rating: 5, comment: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      await getProduct(id)
      setLoading(false)
    }
    loadProduct()
  }, [id])

  const handleAddToCart = async () => {
    const success = await addToCart(currentProduct._id, quantity)
    if (success) {
      alert('Added to cart!')
      setQuantity(1)
    }
  }

  const handleAddReview = async (e) => {
    e.preventDefault()
    if (!user) {
      navigate('/login')
      return
    }
    setSubmitting(true)
    const success = await addReview(currentProduct._id, review.rating, review.comment)
    if (success) {
      alert('Review added!')
      setReview({ rating: 5, comment: '' })
    }
    setSubmitting(false)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-600">Loading...</p></div>
  }

  if (!currentProduct) {
    return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-600">Product not found</p></div>
  }

  return (
    <div className="py-12">
      <div className="container-custom">
        <button 
          onClick={() => navigate('/products')}
          className="text-blue-600 mb-6 hover:underline"
        >
          ← Back to Products
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <span className="text-9xl">📦</span>
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{currentProduct.name}</h1>
            
            {/* Category & Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="badge">{currentProduct.category}</div>
              <div className="flex items-center">
                <span className="text-yellow-400 mr-2">⭐</span>
                <span>{currentProduct.rating || 'No'} / 5 ({currentProduct.reviews?.length || 0} reviews)</span>
              </div>
            </div>

            {/* Price & Stock */}
            <div className="mb-6">
              <p className="text-4xl font-bold text-blue-600 mb-2">${currentProduct.price.toFixed(2)}</p>
              <p className={`text-lg ${currentProduct.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {currentProduct.stock > 0 ? `${currentProduct.stock} in stock` : 'Out of stock'}
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-8">{currentProduct.description}</p>

            {/* Add to Cart */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <label className="font-semibold">Quantity:</label>
                <select 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="input-field w-24"
                  disabled={currentProduct.stock === 0}
                >
                  {Array.from({ length: Math.min(10, currentProduct.stock) }, (_, i) => i + 1).map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <button 
                onClick={handleAddToCart}
                disabled={currentProduct.stock === 0}
                className="w-full btn-primary py-3 text-lg disabled:opacity-50"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Existing Reviews */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
            {currentProduct.reviews && currentProduct.reviews.length > 0 ? (
              <div className="space-y-4">
                {currentProduct.reviews.map((review, idx) => (
                  <div key={idx} className="card p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold">{review.userName}</h4>
                      <div className="text-yellow-400">{'⭐'.repeat(review.rating)}</div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{review.comment}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No reviews yet</p>
            )}
          </div>

          {/* Add Review Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Leave a Review</h2>
            {user ? (
              <form onSubmit={handleAddReview} className="card p-6">
                <div className="mb-4">
                  <label className="block font-semibold mb-2">Rating</label>
                  <select 
                    value={review.rating}
                    onChange={(e) => setReview({...review, rating: parseInt(e.target.value)})}
                    className="input-field"
                  >
                    {[1, 2, 3, 4, 5].map(n => (
                      <option key={n} value={n}>{n} Star{'s' if n !== 1 else ''}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block font-semibold mb-2">Comment</label>
                  <textarea 
                    value={review.comment}
                    onChange={(e) => setReview({...review, comment: e.target.value})}
                    className="input-field min-h-24"
                    placeholder="Share your thoughts..."
                  />
                </div>
                <button 
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="card p-6 bg-blue-50">
                <p className="mb-4">Log in to leave a review</p>
                <a href="/login" className="btn-primary">Login</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
