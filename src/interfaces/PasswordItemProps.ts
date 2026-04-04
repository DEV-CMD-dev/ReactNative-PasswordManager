export default interface PasswordItemProps {
  id: number;
  website: string;
  user: string;
  password: string;
  onDelete: (id: number) => void;
}