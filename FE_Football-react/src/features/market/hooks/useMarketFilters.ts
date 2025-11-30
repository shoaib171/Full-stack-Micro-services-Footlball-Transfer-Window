import { useState } from "react";
import { MarketListing, Team } from "@/lib/api";

interface UseMarketFiltersProps {
  listings: MarketListing[];
  myTeam: Team | null;
}

export const useMarketFilters = ({ listings, myTeam }: UseMarketFiltersProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [status, setStatus] = useState("active");

  return {
    searchTerm,
    minPrice,
    maxPrice,
    status,
    filteredListings: listings,
    setSearchTerm,
    setMinPrice,
    setMaxPrice,
    setStatus,
  };
};
