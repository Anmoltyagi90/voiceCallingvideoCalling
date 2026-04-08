import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { useEffect, useRef } from "react";

function App() {
  const zpRef = useRef(null);
  const userID = "user" + Math.floor(Math.random() * 1000);
  const userName = "react_" + userID;
  const appID = 1782500151;
  const serverSecret = "2b636732ad5e654bade7be8d914202aa";
  const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    null,
    userID,
    userName,
  );

  useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(TOKEN);
    zpRef.current = zp;
    zp.addPlugins({ ZIM });
  }, [TOKEN]);

  function invite(callType) {
    const targetUser = {
      userID: prompt("Enter callee's userId"),
      userName: prompt("Enter callee's userName"),
    };
    zpRef.current
      .sendCallInvitation({
        callees: [targetUser],
        callType,
        timeout: 60, // Timeout duration (second). 60s by default, range from [1-600s].
      })
      .then((res) => {
        console.warn(res);
      })
      .catch((err) => {
        console.warn(err);
      });
  }

  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#1a2229] to-black flex items-center justify-center">
      <div className="w-[500px] h-[400px] bg-[#0d1014] border border-[#313030] rounded-2xl shadow-lg flex flex-col justify-center items-center gap-6">
        <h2 className="text-white text-xl">
          <span className="text-blue-500 font-semibold">UserName: </span>
          {userName}
        </h2>

        <h2 className="text-white text-xl">
          <span className="text-blue-500 font-semibold">UserId: </span>
          {userID}
        </h2>

        <button
          className="w-[200px] h-[50px] bg-white text-black text-2xl rounded-2xl cursor-pointer"
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}
        >
          Voice Call
        </button>
        <button className="w-[200px] h-[50px] bg-white text-black text-2xl rounded-2xl cursor-pointer"  onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}>
          Video Call
        </button>
      </div>
    </div>
  );
}

export default App;
