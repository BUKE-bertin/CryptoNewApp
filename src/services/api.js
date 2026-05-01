import axios from 'axios';

// Use environment variable for API URL (fallback to default if not set)
const API_URL = import.meta.env.VITE_API_URL || 'https://min-api.cryptocompare.com/data/v2/news/?lang=EN';

export const fetchCryptoNews = async (category = 'All') => {
  try {
    let url = API_URL;
    // Note: CryptoCompare allows filtering by categories
    if (category !== 'All') {
      const categoryMap = {
        'Bitcoin': 'BTC',
        'Altcoins': 'ETH,XRP,ADA,SOL',
        'NFT': 'NFT',
        'Regulation': 'Regulation'
      };
      const catCode = categoryMap[category] || category;
      url += `&categories=${catCode}`;
    }
    const API_KEY = import.meta.env.VITE_API_KEY;
    const config = API_KEY ? { headers: { authorization: `Apikey ${API_KEY}` } } : {};
    
    const response = await axios.get(url, config);
    if (response.data && Array.isArray(response.data.Data)) {
      return response.data.Data;
    } else if (response.data && response.data.Message) {
      throw new Error(response.data.Message);
    }
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Error fetching crypto news:', error);
    throw error;
  }
};
