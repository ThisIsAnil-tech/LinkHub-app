import React from "react";
import API from "../api/api";
import IconButton from "./IconButton";
import "../styles/cards.css";
import toast from "react-hot-toast";
import copyIcon from "../source-img/copy-link.png";
import visitIcon from "../source-img/external-link.png";
import deleteIcon from "../source-img/delete.png";
import { useSwipeable } from "react-swipeable";

const LinkCard = ({ link, onDelete }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(link.profileLink);
    toast.success("Link copied!");
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this link?")) return;
    await API.delete(`/links/${link._id}`);
    if (onDelete) onDelete();
  };

  const handlers = useSwipeable({
    onSwipedLeft: () => onDelete && handleDelete(),
    trackMouse: true
  });

  return (
    <div className="card" {...handlers}>
      <div className="card-top">
        <img src={link.logoUrl || "/assets/placeholder-logo.png"} alt="" className="card-logo"/>
        <div>
          <h3>{link.siteName}</h3>
          <p className="username">{link.username}</p>
          <p className="clicks">{link.clicks || 0} clicks</p>
        </div>
      </div>
      <span className="badge">{link.category}</span>
      <div className="card-buttons">
        <IconButton icon={copyIcon} title="Copy" onClick={copyToClipboard} />
        <button
          className="icon-btn"
          onClick={async () => {
            try {
              await API.post(`/links/click/${link._id}`);
            } catch {}
            window.open(link.profileLink, "_blank");
          }}
        >
          <img src={visitIcon} alt="visit"/>
        </button>
        {onDelete && (
          <IconButton icon={deleteIcon} title="Delete" onClick={handleDelete}/>
        )}
      </div>
    </div>
  );
};

export default LinkCard;