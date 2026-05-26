import type Profile from "~/models/Profile";

export function useUpdateProfile() {
  const supabase = useSupabaseClient<any>();

  const updateLoading = ref<boolean>(false);
  const updateError = ref<string | null>(null);

  const updateProfileData = async (payload: Partial<Profile>) => {
    updateLoading.value = true;
    updateError.value = null;

    try {
      // Pobieramy ID bezpośrednio z sesji w ułamku sekundy przed zapisem,
      // omijając problemy z reaktywnością Vue
      const { data: authData } = await supabase.auth.getUser();

      const { error } = await supabase
        .from("profiles")
        .update(payload)
        .eq("user_id", authData.user?.id);

      if (error) throw error;

      return "success";
    } catch (error: any) {
      updateError.value =
        error.message || "An error occurred while updating profile.";
      console.error("Update Error:", error);
      return "error";
    } finally {
      updateLoading.value = false;
    }
  };

  return {
    updateLoading,
    updateError,
    updateProfileData,
  };
}
