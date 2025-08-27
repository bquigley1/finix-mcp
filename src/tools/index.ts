import { ToolFactory } from '../types.js';

// Search tools
import searchDocs from './search/searchDocs.js';

// Identity tools
import createBuyer from './identities/createBuyer.js';
import createSeller from './identities/createSeller.js';
import listBuyers from './identities/listBuyers.js';
import listSellers from './identities/listSellers.js';

// Payment Link tools
import createPaymentLink from './payment-links/createPaymentLink.js';

export const allTools: ToolFactory[] = [
  // Search & Documentation
  searchDocs,
  
  // Identities (Buyers/Sellers)
  createBuyer,
  createSeller,
  listBuyers,
  listSellers,
  
  // Payment Links
  createPaymentLink,
];

export {
  // Search
  searchDocs,
  
  // Identities
  createBuyer,
  createSeller,
  listBuyers,
  listSellers,
  
  // Payment Links
  createPaymentLink,
};