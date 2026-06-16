import { Avatar, AvatarImage } from "@/components/ui/avatar";

const UserCard = () => {
  return (
    <div>
      <Avatar size="lg">
        <AvatarImage src="https://cdn-icons-png.flaticon.com/128/4202/4202843.png" />
      </Avatar>
    </div>
  );
};

export default UserCard;