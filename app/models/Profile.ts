export default interface Profile {
  id: number;
  user_id: string;
  email: string;
  name: string;
  surname: string;
  date_of_birth: string;
  city: string;
  country: string;
  gender: string;
  role: "agent" | "client";
}
