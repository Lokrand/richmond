import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { catApi, getCatOfWeek, postApi, setCatOfWeek } from '../config';
import { auth } from '../lib/auth';
import {
    InternalApiPostListPostsResponse,
    InternalApiPostPostResponse,
} from '../client/models';

export const catQueryKeys = {
    all: ['cats'] as const,
    ofWeek: ['cat-of-week'] as const,
    detail: (id: number) => ['cat', id] as const,
};

export const postQueryKeys = {
    all: ['posts'] as const,
};

export const useCats = () => useQuery({
    queryKey: catQueryKeys.all,
    queryFn: () => catApi.apiV1CatAllGet(),
});

export const useCatOfWeek = () => useQuery({
    queryKey: catQueryKeys.ofWeek,
    queryFn: getCatOfWeek,
    staleTime: 60 * 1000,
});

export const useSetCatOfWeek = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (catId: number) => {
            const authHeader = await auth.getAuthorizationHeader();
            if (!authHeader) throw new Error('Требуется авторизация');
            return setCatOfWeek(catId, authHeader.Authorization);
        },
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: catQueryKeys.all }),
                queryClient.invalidateQueries({ queryKey: catQueryKeys.ofWeek }),
            ]);
        },
    });
};

export const useCat = (id: number) => useQuery({
    queryKey: catQueryKeys.detail(id),
    queryFn: () => catApi.apiV1CatIdGet({ id }, { cache: 'no-store' }),
    enabled: Number.isInteger(id),
});

export const useCatPosts = (catId: number) => useQuery<
    InternalApiPostListPostsResponse,
    Error,
    InternalApiPostPostResponse[]
>({
    queryKey: postQueryKeys.all,
    queryFn: () => postApi.apiV1PostAllGet({ limit: 100 }),
    select: (response) => (response.posts ?? []).filter((post) => post.catId === String(catId)),
    enabled: Number.isInteger(catId),
});
