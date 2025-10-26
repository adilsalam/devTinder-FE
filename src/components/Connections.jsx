import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionSlice";
import ConnectionCard from "./ConnectionCard";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  const getConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnection(res?.data?.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    getConnections();
  }, []);

  if (!connections) return;
  if (connections.length === 0) return <div>No Connections</div>;

  return (
    connections && (
      <div className="">
        <p className="text-xl font-bold text-center my-5">Connections</p>
        <div className="flex flex-col items-center gap-3 ">
          {connections.map((connection) => (
            <ConnectionCard connection={connection} key={connection._id} />
          ))}
        </div>
      </div>
    )
  );
};

export default Connections;
