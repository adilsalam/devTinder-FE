import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests } from "../utils/requestSlice";
import ConnectionCard from "./ConnectionCard";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);

  const getRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests", {
        withCredentials: true,
      });
      dispatch(addRequests(res?.data?.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    getRequests();
  }, []);

  if (!requests) return;
  if (requests.length === 0) return <div>No Requests</div>;

  return (
    <div>
      <p className="text-xl font-bold text-center my-5">Requests</p>
      <div className="flex flex-col items-center gap-3">
        {requests.map((request) => (
          <ConnectionCard
            request={request}
            connection={request.fromUserId}
            showButtons={true}
            key={request.fromUserId._id}
          />
        ))}
      </div>
    </div>
  );
};

export default Requests;
