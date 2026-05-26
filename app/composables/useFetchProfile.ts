import type Profile from "~/models/Profile";

export const useFetchProfile = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  const {
    data: profileData,
    pending: profileLoading,
    error: profileError,
    refresh: profileRefresh,
    status, // <--- Wyciągamy status ('idle' | 'pending' | 'success' | 'error')
  } = useAsyncData<Profile | null>(
    "user-profile",
    async () => {
      if (!user.value) return null;

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.value.id)
        .single();

      if (error) throw error;
      return data as Profile;
    },
    {
      watch: [user],
      immediate: true,
    },
  );

  // Zwracamy status do komponentów
  return { profileData, profileLoading, profileError, profileRefresh, status };
};
