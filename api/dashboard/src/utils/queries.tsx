import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "./apiClient";

export function useMetrics() {
    return useQuery({
        queryKey: ["metrics"],
        queryFn: () => apiRequest("/dashboard/metrics"),
        refetchInterval: 10000, 
    });
}

export function useRecentDeals() {
    return useQuery({
        queryKey: ["recentDeals"],
        queryFn: () => apiRequest("/dashboard/recent_deals"),
        refetchInterval: 60000, 
    });
}

export function useNewOffers() {
    return useQuery({
        queryKey: ["newOffers"],
        queryFn: () => apiRequest("/dashboard/new_offers"),
        refetchInterval: 60000, 
    });
}

export function useTopCategories() {
    return useQuery({
        queryKey: ["topCategories"],
        queryFn: () => apiRequest("/dashboard/top_categories"),
        refetchInterval: 60000, 
    });
}

type CreateTokenInput = {
    username: string;
    password: string;
};

export function useCreateToken() {
    return useMutation({
        mutationFn: async (data: CreateTokenInput) => {
            const body = new URLSearchParams();
            body.append("username", data.username);
            body.append("password", data.password);

            return apiRequest("/token", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: body.toString(),
            });
        },
    });
}