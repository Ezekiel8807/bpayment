"use client";

import React, { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";

export default function ScannerFrame() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    let isSubscribed = true;
    let animationFrameId: number;
    const streamRef = { current: null as MediaStream | null };

    const stopCamera = () => {
      isSubscribed = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          track.stop();
          track.enabled = false;
        });
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      }
    };

    const startCamera = async () => {
      try {
        const constraints = {
          video: { facingMode: "environment" },
        };
        const mediaStream =
          await navigator.mediaDevices.getUserMedia(constraints);

        if (!isSubscribed) {
          mediaStream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = mediaStream;
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.setAttribute("playsinline", "true");

          try {
            await videoRef.current.play();
            if (isSubscribed) {
              setIsScanning(true);
              requestAnimationFrame(tick);
            }
          } catch (playErr: any) {
            if (playErr.name === "AbortError") {
              console.warn("Scanner: play() request was interrupted.");
            } else {
              throw playErr;
            }
          }
        }
      } catch (err) {
        if (isSubscribed) {
          console.error("Error accessing camera:", err);
          setError(
            "Unable to access camera. Please ensure permissions are granted.",
          );
        }
      }
    };

    const tick = () => {
      if (!isSubscribed) return;
      if (videoRef.current?.readyState === videoRef.current?.HAVE_ENOUGH_DATA) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (canvas) {
          const context = canvas.getContext("2d", { willReadFrequently: true });
          if (context) {
            canvas.height = video.videoHeight;
            canvas.width = video.videoWidth;
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = context.getImageData(
              0,
              0,
              canvas.width,
              canvas.height,
            );
            const code = jsQR(
              imageData.data,
              imageData.width,
              imageData.height,
              {
                inversionAttempts: "dontInvert",
              },
            );

            if (code && isSubscribed) {
              console.log("Found QR code", code.data);
              // Handle scan result without blocking alert
              setIsScanning(false);
              stopCamera();
              // In a real app, you'd navigate or show a UI result here
            }
          }
        }
      }
      if (isSubscribed) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    startCamera();

    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center flex-1 px-10 py-6">
      {/* Container for Video and Overlay */}
      <div className="relative w-64 h-64 bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-[#1a1c1e] dark:border-slate-700">
        {/* Real video feed */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Hidden canvas for jsQR processing */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Corner brackets - Decorative Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute top-4 left-4 w-10 h-10 border-t-[4px] border-l-[4px] border-white rounded-tl-lg" />
          <span className="absolute top-4 right-4 w-10 h-10 border-t-[4px] border-r-[4px] border-white rounded-tr-lg" />
          <span className="absolute bottom-4 left-4 w-10 h-10 border-b-[4px] border-l-[4px] border-white rounded-bl-lg" />
          <span className="absolute bottom-4 right-4 w-10 h-10 border-b-[4px] border-r-[4px] border-white rounded-br-lg" />
        </div>

        {/* Scanning line animation */}
        {isScanning && (
          <div className="absolute inset-x-6 animate-scan-line pointer-events-none z-10">
            <div className="h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-100 shadow-[0_0_8px_rgba(96,165,250,0.8)] rounded-full" />
          </div>
        )}

        {/* Error/Loading State */}
        {!isScanning && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white text-xs font-bold uppercase tracking-wider">
            Initializing...
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white text-center p-4 text-xs font-bold uppercase tracking-wider">
            {error}
          </div>
        )}
      </div>

      {/* Helper text */}
      <p className="mt-8 text-center text-[13px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
        Point your camera at a merchant&apos;s QR code
      </p>
    </div>
  );
}
