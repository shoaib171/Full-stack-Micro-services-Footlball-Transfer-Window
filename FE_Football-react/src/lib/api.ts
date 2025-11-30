import axios from 'axios';

const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:3001';
const TEAM_API_URL = import.meta.env.VITE_TEAM_API_URL || 'http://localhost:3002';
const MARKET_API_URL = import.meta.env.VITE_MARKET_API_URL || 'http://localhost:3003';
const TRANSFER_API_URL = import.meta.env.VITE_TRANSFER_API_URL || 'http://localhost:3004';
const API_GATEWAY_URL = import.meta.env.VITE_API_GATEWAY || '';
const MARKET_WRITE_URL = API_GATEWAY_URL || MARKET_API_URL;

export interface AuthResponse {
  message: string;
  token: string;
  user: {
    id: string;
    email: string;
  };
}

export interface Team {
  id: string;
  owner_id: string;
  name: string;
  budget: string;
  created_at: string;
  updated_at: string;
}

export interface Player {
  id: string;
  name: string;
  position: string;
}

export interface TeamsResponse {
  items: Team[];
  limit: number;
  offset: number;
}

export interface PlayersResponse {
  items: Player[];
}

export interface MarketListing {
  id: string;
  seller_team_id: string;
  buyer_team_id: string | null;
  player_id: string;
  price: string;
  status: string;
  seller_team_name: string;
  player_name: string;
  created_at: string;
  updated_at: string;
}

export interface MarketListingsResponse {
  items: MarketListing[];
  limit: number;
  offset: number;
}

export interface Transfer {
  id: string;
  seller_team_id: string;
  buyer_team_id: string;
  player_id: string;
  price: string;
  listing_id: string;
  occurred_at: string;
}

export interface TransfersResponse {
  items: Transfer[];
  limit: number;
  offset: number;
}

export const authApi = {
  authenticate: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await fetch(`${AUTH_API_URL}/auth/authenticate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error('Authentication failed');
    }

    return response.json();
  },
};

export const teamApi = {
  getMyTeams: async (token: string): Promise<TeamsResponse> => {
    const response = await fetch(`${TEAM_API_URL}/teams?owner=me`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch teams');
    }

    return response.json();
  },

  getTeamPlayers: async (teamId: string, token: string): Promise<PlayersResponse> => {
    const response = await fetch(`${TEAM_API_URL}/teams/${teamId}/players`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch team players');
    }

    return response.json();
  },
};

export const marketApi = {
  getListings: async (
    token: string,
    params?: {
      status?: string;
      team?: string;
      player?: string;
      minPrice?: number;
      maxPrice?: number;
      limit?: number;
      offset?: number;
    }
  ): Promise<MarketListingsResponse> => {
    const queryParams = new URLSearchParams();
    queryParams.append('status', params?.status || 'active');
    if (params?.team) queryParams.append('team', params.team);
    if (params?.player) queryParams.append('player', params.player);
    if (params?.minPrice !== undefined) queryParams.append('minPrice', params.minPrice.toString());
    if (params?.maxPrice !== undefined) queryParams.append('maxPrice', params.maxPrice.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.offset) queryParams.append('offset', params.offset.toString());

    const response = await fetch(`${MARKET_API_URL}/listings?${queryParams}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch market listings');
    }

    return response.json();
  },

  createListing: async (
    token: string,
    data: { sellerTeamId: string; playerId: string; price: number }
  ): Promise<MarketListing> => {
    try {
      const response = await axios.post(`${MARKET_WRITE_URL}/listings`, data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to create listing');
    }
  },

  buyListing: async (token: string, listingId: string, buyerTeamId: string): Promise<any> => {
    try {
      const response = await axios.post(
        `${MARKET_WRITE_URL}/listings/${listingId}/buy`,
        { buyerTeamId },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to buy player');
    }
  },

  cancelListing: async (token: string, listingId: string): Promise<void> => {
    try {
      await axios.post(`${MARKET_WRITE_URL}/listings/${listingId}/cancel`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to cancel listing');
    }
  },
};

export const transferApi = {
  getTransfers: async (
    token: string,
    teamId: string,
    params?: { limit?: number; offset?: number }
  ): Promise<TransfersResponse> => {
    const queryParams = new URLSearchParams({ teamId });
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.offset) queryParams.append('offset', params.offset.toString());

    const response = await fetch(`${TRANSFER_API_URL}/transfers?${queryParams}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch transfers');
    }

    return response.json();
  },
};
