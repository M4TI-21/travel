import { ref } from "vue";

export const useFetchUserGroups = () => {
  const supabase = useSupabaseClient<any>();
  const groups = ref<any[]>([]);
  const loading = ref(true);
  const error = ref<string | null>(null);

  const fetchGroups = async () => {
    loading.value = true;
    error.value = null;

    try {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id;

      if (!userId) {
        groups.value = [];
        return;
      }

      const { data: myGroupLinks, error: linkError } = await supabase
        .from("user_group")
        .select("group_id")
        .eq("user_id", userId);

      if (linkError) throw linkError;

      const myGroupIds = (myGroupLinks || []).map((link: any) => link.group_id);

      if (myGroupIds.length === 0) {
        groups.value = [];
        return;
      }

      const { data: groupsData, error: groupsError } = await supabase
        .from("groups")
        .select(
          `
          *,
          user_group ( user_id )
        `,
        )
        .in("id", myGroupIds)
        .order("created_at", { ascending: false });

      if (groupsError) throw groupsError;

      const { data: profilesData, error: profilesError } = await supabase
        .from("profiles")
        .select("*");

      if (profilesError) throw profilesError;

      const mappedGroups = (groupsData || []).map((group: any) => {
        const memberIds = group.user_group.map((ug: any) => ug.user_id);
        const members = (profilesData || []).filter((profile: any) =>
          memberIds.includes(profile.user_id),
        );

        return {
          ...group,
          members,
        };
      });

      groups.value = mappedGroups;
    } catch (err: any) {
      console.error("Error fetching user groups:", err);
      error.value = err.message || "Wystąpił błąd podczas pobierania grup.";
    } finally {
      loading.value = false;
    }
  };

  fetchGroups();

  return { groups, loading, error, refresh: fetchGroups };
};
