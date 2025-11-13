import { useState } from 'react';

import {
  Box,
  Grid,
  Card,
  Modal,
  Stack,
  Rating,
  Avatar,
  Select,
  Divider,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

const reviewTrendData = [
  { year: '2016', good: 40, neutral: 30, bad: 20 },
  { year: '2017', good: 60, neutral: 40, bad: 25 },
  { year: '2018', good: 50, neutral: 35, bad: 15 },
  { year: '2019', good: 45, neutral: 30, bad: 20 },
  { year: '2020', good: 48, neutral: 20, bad: 10 },
  { year: '2021', good: 50, neutral: 30, bad: 0 },
];

const topProducts = [
  { name: 'T shirt printed', reviews: 142, image: '/assets/images/products/product_1.jpg' },
  { name: 'Nike Funky Shoes', reviews: 98, image: '/assets/images/products/product_2.jpg' },
  { name: 'Ladies Jeans', reviews: 87, image: '/assets/images/products/product_3.jpg' },
];

const allReviews = [
  {
    id: 1,
    product: 'T shirt printed',
    customer: 'Sarah Johnson',
    rating: 5,
    comment: 'Excellent sound quality and comfortable fit. Highly recommended!',
    date: 'Dec 15, 2023',
    image: '/assets/images/tshirt.png',
  },
  {
    id: 2,
    product: 'Ladies Jeans',
    customer: 'Mike Chen',
    rating: 4,
    comment: 'Good protection but a bit bulky. Overall satisfied with purchase.',
    date: 'Dec 15, 2023',
    image: '/assets/images/jeans.png',
  },
];

export function FileManagerView() {
  const [productFilter, setProductFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const [openModal, setOpenModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);

  const [openReportModal, setOpenReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportComment, setReportComment] = useState('');


  const handleOpenModal = (review) => {
    setSelectedReview(review);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedReview(null);
  };

  const filteredReviews = allReviews.filter((review) => {
    const productMatch = productFilter === 'all' || review.product === productFilter;
    const ratingMatch = ratingFilter === 'all' || review.rating === ratingFilter;
    return productMatch && ratingMatch;
  });

  return (
    <DashboardContent>
      <Typography variant="h4" mb={3}>
        Review Management
      </Typography>

      <Grid container spacing={3}>
        {/* Summary Cards */}
        {[
          { label: 'Total Reviews', value: '1,247', color: '#3b82f6', icon: 'ph:star-duotone' },
          {
            label: 'Average Rating',
            value: '4.3/5.0',
            color: '#10b981',
            icon: 'ph:star-half-duotone',
          },
          {
            label: 'Positive Reviews',
            value: '87%',
            color: '#facc15',
            icon: 'ph:thumbs-up-duotone',
          },
          { label: 'Reported Reviews', value: '23', color: '#ef4444', icon: 'ph:flag-duotone' },
        ].map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.label}>
            <Card sx={{ p: 2 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Iconify icon={item.icon} width={32} height={32} color={item.color} />
                <div>
                  <Typography variant="subtitle2" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Typography variant="h5" sx={{ color: item.color }}>
                    {item.value}
                  </Typography>
                </div>
              </Stack>
            </Card>
          </Grid>
        ))}

        <Grid item xs={12}>
          <Grid container spacing={3}>
            {/* All Reviews Table */}
            <Grid item xs={12} md={8}>
              <Card sx={{ p: 2 }}>
                <Typography variant="h6" mb={2}>
                  All Reviews
                </Typography>

                <Stack direction="row" spacing={2} mb={2}>
                  <Select
                    size="small"
                    value={productFilter}
                    onChange={(e) => setProductFilter(e.target.value)}
                  >
                    <MenuItem value="all">All Products</MenuItem>
                    {topProducts.map((prod) => (
                      <MenuItem key={prod.name} value={prod.name}>
                        {prod.name}
                      </MenuItem>
                    ))}
                  </Select>

                  <Select
                    size="small"
                    value={ratingFilter}
                    onChange={(e) => setRatingFilter(e.target.value)}
                  >
                    <MenuItem value="all">All Ratings</MenuItem>
                    <MenuItem value={5}>5 Stars</MenuItem>
                    <MenuItem value={4}>4 Stars</MenuItem>
                    <MenuItem value={3}>3 Stars</MenuItem>
                    <MenuItem value={2}>2 Stars</MenuItem>
                    <MenuItem value={1}>1 Star</MenuItem>
                  </Select>

                  <TextField
                    size="small"
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                  />
                </Stack>

                {filteredReviews.length === 0 ? (
                  <EmptyContent title="No Reviews Found" />
                ) : (
                  filteredReviews.map((review) => (
                    <Box
                      key={review.id}
                      sx={{ mb: 2, cursor: 'pointer' }}
                      onClick={() => handleOpenModal(review)}
                    >
                      <Stack direction="row" spacing={2}>
                        <Avatar src={review.image} variant="square" />
                        <Box flexGrow={1}>
                          <Typography fontWeight={600}>{review.product}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {review.customer} | {review.date}
                          </Typography>
                          <Rating value={review.rating} readOnly size="small" />
                          <Typography variant="body2" sx={{ mt: 1 }}>
                            {review.comment}
                          </Typography>
                        </Box>
                      </Stack>
                      <Divider sx={{ my: 2 }} />
                    </Box>
                  ))
                )}
              </Card>
            </Grid>

            {/* Review Policy & Notes */}
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 2 }}>
                <Typography variant="h6" mb={2}>
                  Review Policy & Notes
                </Typography>

                <Typography variant="subtitle2" gutterBottom>
                  Reporting Guidelines
                </Typography>
                <ul style={{ paddingLeft: '20px', margin: 0 }}>
                  <li>Offensive or inappropriate content</li>
                  <li>Fake or spam reviews</li>
                  <li>Wrong product reviews</li>
                  <li>Misleading information</li>
                </ul>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" gutterBottom>
                  Important Notes
                </Typography>
                <ul style={{ paddingLeft: '20px', margin: 0 }}>
                  <li>Only verified customers can leave reviews</li>
                  <li>Reported reviews require admin approval</li>
                  <li>Reviews are not automatically removed</li>
                  <li>All reports are manually reviewed</li>
                </ul>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Review Detail Modal */}
      {/* Review Detail Modal */}
      <Modal open={openModal} onClose={handleCloseModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}
        >
          {selectedReview && (
            <>
              <Typography variant="h6" mb={2}>
                Review Details
              </Typography>

              <Typography>
                <strong>Product:</strong> {selectedReview.product}
              </Typography>
              <Typography>
                <strong>Customer:</strong> {selectedReview.customer}
              </Typography>
              <Typography>
                <strong>Date:</strong> {selectedReview.date}
              </Typography>

              <Box mt={1}>
                <Typography>
                  <strong>Rating:</strong>
                </Typography>
                <Rating value={selectedReview.rating} readOnly />
              </Box>

              <Box mt={2}>
                <Typography>
                  <strong>Comment:</strong>
                </Typography>
                <Typography variant="body2">{selectedReview.comment}</Typography>
              </Box>

              <Box mt={3} textAlign="right">
                <button
                  type="button"
                  onClick={() => setOpenReportModal(true)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    background: '#ef4444',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Report Review
                </button>
              </Box>
            </>
          )}
        </Box>
      </Modal>

      {/* Report Review Nested Modal */}
      <Modal open={openReportModal} onClose={() => setOpenReportModal(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 420,
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Report Review
          </Typography>

          <Typography variant="body2" mb={2}>
            Please select the reason for reporting this review:
          </Typography>

          <Stack spacing={2}>
            <Select
              fullWidth
              size="small"
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
            >
              <MenuItem value="">Select a reason</MenuItem>
              <MenuItem value="offensive">Offensive content</MenuItem>
              <MenuItem value="spam">Spam or fake review</MenuItem>
              <MenuItem value="irrelevant">Irrelevant or incorrect info</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>

            {reportReason === 'other' && (
              <TextField
                label="Additional comments (optional)"
                multiline
                rows={3}
                value={reportComment}
                onChange={(e) => setReportComment(e.target.value)}
              />
            )}

            <Box textAlign="right">
              <button
                type="button"
                onClick={() => {
                  // handle your report submission logic here
                  console.log('Reported:', {
                    reviewId: selectedReview.id,
                    reason: reportReason,
                    comment: reportComment,
                  });
                  setOpenReportModal(false);
                  setOpenModal(false);
                }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: '#ef4444',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Submit Report
              </button>
            </Box>
          </Stack>
        </Box>
      </Modal>
    </DashboardContent>
  );
}
