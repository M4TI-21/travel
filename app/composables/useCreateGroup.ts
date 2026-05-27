export const useCreateGroup = () => {
  const supabase = useSupabaseClient<any>();
  const loading = ref(false);
  const error = ref<string | null>(null);

  const createGroup = async (
    name: string,
    description: string,
    userIds: string[],
  ) => {
    loading.value = true;
    error.value = null;

    try {
      const { data: newGroup, error: groupError } = await supabase
        .from("groups")
        .insert({
          name: name.trim(),
          description: description.trim() || null,
        })
        .select("id")
        .single();

      if (groupError) throw groupError;
      if (!newGroup) throw new Error("Failed to create group.");

      const userGroupRelations = userIds.map((userId) => ({
        group_id: newGroup.id,
        user_id: userId,
      }));

      const { error: relationError } = await supabase
        .from("user_group")
        .insert(userGroupRelations);

      if (relationError) throw relationError;

      return true;
    } catch (err: any) {
      console.error("Błąd podczas tworzenia grupy:", err);
      error.value = err.message || "An unexpected error occurred.";
      return false;
    } finally {
      loading.value = false;
    }
  };

  return { createGroup, loading, error };
};
