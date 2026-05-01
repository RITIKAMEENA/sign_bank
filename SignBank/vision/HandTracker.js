import React, { useRef, useEffect, useState } from "react";
import { Hands } from "@mediapipe/hands";
import { Camera } from "@mediapipe/camera_utils";
 
function HandTracker() {
  const focusRef = useRef("username");
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
 
  // ✅ MUST be inside component
  const [focus, setFocus] = useState("username");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
 
  useEffect(() => {
  focusRef.current = focus;
}, [focus]);
 
  useEffect(() => {
    const hands = new Hands({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    });
 
    hands.setOptions({
      maxNumHands: 2,
      modelComplexity: 0,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7,
    });
 
    let gestureBuffer = [];
    let lastGesture = "";
    let lastTime = 0;
 
    function countFingers(landmarks, handLabel) {
      let fingers = 0;
 
      if (handLabel === "Right") {
        if (landmarks[4].x < landmarks[3].x) fingers++;
      } else {
        if (landmarks[4].x > landmarks[3].x) fingers++;
      }
 
      if (landmarks[8].y < landmarks[6].y) fingers++;
      if (landmarks[12].y < landmarks[10].y) fingers++;
      if (landmarks[16].y < landmarks[14].y) fingers++;
      if (landmarks[20].y < landmarks[18].y) fingers++;
 
      return fingers;
    }
 
    hands.onResults((results) => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
 
      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
 
      // 🔥 DRAW LANDMARKS
      if (results.multiHandLandmarks) {
        for (const landmarks of results.multiHandLandmarks) {
          for (let i = 0; i < landmarks.length; i++) {
            const x = landmarks[i].x * canvas.width;
            const y = landmarks[i].y * canvas.height;
 
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, 2 * Math.PI);
            ctx.fillStyle = "red";
            ctx.fill();
          }
 
          const connections = [
            [0,1],[1,2],[2,3],[3,4],
            [0,5],[5,6],[6,7],[7,8],
            [5,9],[9,10],[10,11],[11,12],
            [9,13],[13,14],[14,15],[15,16],
            [13,17],[17,18],[18,19],[19,20],
            [0,17]
          ];
 
          connections.forEach(([s, e]) => {
            const x1 = landmarks[s].x * canvas.width;
            const y1 = landmarks[s].y * canvas.height;
            const x2 = landmarks[e].x * canvas.width;
            const y2 = landmarks[e].y * canvas.height;
 
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = "green";
            ctx.lineWidth = 2;
            ctx.stroke();
          });
        }
      }
 
      // 🔥 GESTURE LOGIC
      if (results.multiHandLandmarks?.length > 0) {
        const handsLandmarks = results.multiHandLandmarks;
 
        let totalFingers = 0;
 
        for (let i = 0; i < handsLandmarks.length; i++) {
          const lm = handsLandmarks[i];
          const label = results.multiHandedness[i].label;
          totalFingers += countFingers(lm, label);
        }
 
        const landmarks = handsLandmarks[0];
 
        let gesture = "Unknown";
 
        // 🔢 Numbers
        if (totalFingers === 0) gesture = "0";
        else if (totalFingers === 1) gesture = "1";
        else if (totalFingers === 2) gesture = "2";
        else if (totalFingers === 3) gesture = "3";
        else if (totalFingers === 4) gesture = "4";
        else if (totalFingers === 5) gesture = "5";
        else if (totalFingers === 6) gesture = "6";
        else if (totalFingers === 7) gesture = "7";
        else if (totalFingers === 8) gesture = "8";
        else if (totalFingers === 9) gesture = "9";
 
        // ✋ Actions
        if (gesture !== "0" && totalFingers === 0) {
          gesture = "FIST";
        }
 
        else if (
          landmarks[4].y < landmarks[2].y &&
          landmarks[8].y > landmarks[6].y &&
          landmarks[12].y > landmarks[10].y &&
          landmarks[16].y > landmarks[14].y &&
          landmarks[20].y > landmarks[18].y
        ) gesture = "THUMB_UP";
 
        else if (
          landmarks[4].y > landmarks[2].y &&
          landmarks[8].y > landmarks[6].y &&
          landmarks[12].y > landmarks[10].y &&
          landmarks[16].y > landmarks[14].y &&
          landmarks[20].y > landmarks[18].y
        ) gesture = "THUMB_DOWN";
 
        else if (
          Math.abs(landmarks[4].x - landmarks[8].x) < 0.05 &&
          Math.abs(landmarks[4].y - landmarks[8].y) < 0.05
        ) gesture = "OK";
 
        else if (
          landmarks[8].y < landmarks[6].y &&
          landmarks[20].y < landmarks[18].y &&
          landmarks[12].y > landmarks[10].y &&
          landmarks[16].y > landmarks[14].y
        ) gesture = "ROCK";
 
        // 🧠 Confidence
        gestureBuffer.push(gesture);
        if (gestureBuffer.length > 7) gestureBuffer.shift();
 
        const count = gestureBuffer.filter(g => g === gesture).length;
        const now = Date.now();
 
        if (
          count >= 5 &&
          gesture !== "Unknown" &&
          gesture !== lastGesture &&
          now - lastTime > 1000
        ) {
          console.log("FINAL:", gesture);
 
          // 🔥 CONTEXT LOGIC
          if (focusRef.current === "username") {
            if (gesture >= "0" && gesture <= "9") {
              setUserId(prev => prev + gesture);
            }
            if (gesture === "ROCK") setFocus("password");
          }
 
          else if (focusRef.current === "password") {
            if (gesture === "OK") {
              setPassword(prev => prev + "*");
            }
            if (gesture === "ROCK") setFocus("login");
          }
 
          else if (focusRef.current === "login") {
            if (gesture === "THUMB_UP") {
              alert(`Login: ${userId}`);
            }
          }
 
          lastGesture = gesture;
          lastTime = now;
        }
 
        ctx.fillStyle = "yellow";
        ctx.font = "20px Arial";
        ctx.fillText("Gesture: " + gesture, 10, 30);
      }
 
      ctx.restore();
    });
 
    if (videoRef.current) {
      const camera = new Camera(videoRef.current, {
        onFrame: async () => {
          if (videoRef.current) {
            await hands.send({ image: videoRef.current });
          }
        },
        width: 640,
        height: 480,
      });
      camera.start();
    }
  }, []);
 
  return (
    <div>
      <h2>Gesture Login</h2>
 
      <input
        value={userId}
        readOnly
        placeholder="User ID"
        style={{ border: focus === "username" ? "3px solid green" : "" }}
      />
 
      <br /><br />
 
      <input
        value={password}
        readOnly
        placeholder="Password"
        style={{ border: focus === "password" ? "3px solid green" : "" }}
      />
 
      <br /><br />
 
      <button
        style={{ border: focus === "login" ? "3px solid green" : "" }}
      >
        Login
      </button>
 
      <div style={{ position: "relative" }}>
        <video ref={videoRef} style={{ width: "640px", position: "absolute" }} />
        <canvas ref={canvasRef} width="640" height="480" style={{ position: "absolute" }} />
      </div>
    </div>
  );
}
 
export default HandTracker;
 