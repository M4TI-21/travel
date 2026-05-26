import type Profile from "~/models/Profile";

export const useFetchAllUsers = () => {
  const supabase = useSupabaseClient<any>();

  const {
    data: users,
    pending: loading,
    error,
    refresh,
  } = useAsyncData<Profile[]>(
    "all-users",
    async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "client")
        .order("name", { ascending: true });

      if (error) throw error;
      return data as Profile[];
    },
    {
      default: () => [],
    },
  );

  return { users, loading, error, refresh };
};
