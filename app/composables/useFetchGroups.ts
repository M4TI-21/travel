import { ref } from "vue";

export const useFetchGroups = () => {
  const supabase = useSupabaseClient<any>();
  const groups = ref<any[]>([]);
  const loading = ref(true);

  const fetchGroups = async () => {
    loading.value = true;
    try {
      const { data: groupsData, error: groupsError } = await supabase.from(
        "groups",
      ).select(`
          *,
          user_group ( user_id )
        `);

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
    } catch (err) {
      console.error("Błąd podczas pobierania grup:", err);
    } finally {
      loading.value = false;
    }
  };

  fetchGroups();

  return { groups, loading, refresh: fetchGroups };
};
