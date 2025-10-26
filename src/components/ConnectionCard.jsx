import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeRequest } from "../utils/requestSlice";
import { useNavigate } from "react-router-dom";

const ConnectionCard = ({
  connection,
  showButtons = false,
  request = null,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { _id, firstName, lastName, about, photoURL } = connection;
  const req_id = request?._id;

  const reviewRequest = async (status, req_id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/" + req_id,
        {},
        { withCredentials: true }
      );
      console.log(res);
      dispatch(removeRequest(req_id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="card w-1/2 bg-base-200 card-s shadow-sm flex flex-row justify-between items-center">
      <div className="card-body flex flex-row gap-6">
        <div>
          <img
            src={
              photoURL ||
              "https://cdn.vectorstock.com/i/500p/43/97/default-avatar-photo-placeholder-icon-grey-vector-38594397.jpg"
            }
            alt=""
            className="w-20 h-20 rounded-full object-cover"
          />
        </div>
        <div>
          <h2 className="card-title">{firstName + " " + lastName}</h2>
          <p className="my-2">{about}</p>
        </div>
      </div>
      {showButtons ? (
        <div className="flex gap-2 mx-6">
          <button
            className="btn btn-primary"
            onClick={() => reviewRequest("accepted", req_id)}
          >
            Accept
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => reviewRequest("rejected", req_id)}
          >
            Reject
          </button>
        </div>
      ) : (
        <div className="flex gap-2 mx-8">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/chat/" + _id)}
          >
            Chat
          </button>
        </div>
      )}
    </div>
  );
};

export default ConnectionCard;
