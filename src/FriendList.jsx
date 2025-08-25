import React from "react";
import Friend from "./Friend";
// 👫 Friends List
function FriendList({ friends, selectedFriend, onSelection }) {
  return (
    <div>
      <ul>
        {friends.map((friend) => (
          <Friend
            key={friend.id}
            friend={friend}
            selectedFriend={selectedFriend}
            onSelection={onSelection}
          />
        ))}
      </ul>
    </div>
  );
}

export default FriendList;
