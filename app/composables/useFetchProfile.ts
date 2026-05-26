import type Profile from "~/models/Profile";

export const useFetchProfile = () => {
  const supabase = useSupabaseClient();
  const user = useSupabaseUser();

  const {
    data: profileData,
    pending: profileLoading,
    error: profileError,
    refresh: profileRefresh,
    status,
  } = useAsyncData<Profile | null>(
    "user-profile",
    async () => {
      console.log("useAsyncData start. Obecny user:", user.value);

      if (!user.value) return null;
      const userId = user.value.sub;

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (error) throw error;

      console.log(data);

      return data as Profile;
    },
    {
      watch: [user],
      immediate: true,
      default: () => null,
    },
  );

  return { profileData, profileLoading, profileError, profileRefresh, status };
};
