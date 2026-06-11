import axios from 'axios';
import toursData from '../data/tours.json';

const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

export async function fetchTours() {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return toursData;
}

export async function fetchTourById(id) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const tour = toursData.find((t) => t.id === id);
  if (!tour) {
    const error = new Error('Tour not found');
    error.response = { status: 404 };
    throw error;
  }
  return tour;
}

export async function submitContactForm(data) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true, message: 'Thank you! We will contact you within 24 hours.', data };
}

export async function submitBookingForm(data) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true, message: 'Booking request received! Check your email for confirmation.', data };
}

export { api };
