import { generateId } from "../utils/generateId.js";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";

const DEFAULT_DURATION = 4000;

function useToast() {
  const [toasts, setToasts] = useState([]);

  const timers = useRef(new Map());

  // Remove an individual notification
  const removeToast = useCallback((id) => {
    const timer = timers.current.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      timers.current.delete(id);
    }

    setToasts((previous) =>
      previous.filter((toast) => toast.id !== id)
    );
  }, []);

  // Create a new notification
  const addToast = useCallback(
    ({
      title,
      message,
      type = "success",
      duration = DEFAULT_DURATION,
    }) => {
      const id = generateId();

      const newToast = {
        id,
        title,
        message,
        type,
        duration,
      };

      setToasts((previous) => [
        ...previous,
        newToast,
      ]);

      const timer = setTimeout(() => {
        removeToast(id);
      }, duration);

      timers.current.set(id, timer);

      return id;
    },
    [removeToast]
  );

  // Remove all notifications
  const clearToasts = useCallback(() => {
    timers.current.forEach((timer) => {
      clearTimeout(timer);
    });

    timers.current.clear();

    setToasts([]);
  }, []);

  // Clean up timers when the hook unmounts
  useEffect(() => {
    const activeTimers = timers.current;

    return () => {
      activeTimers.forEach((timer) => {
        clearTimeout(timer);
      });

      activeTimers.clear();
    };
  }, []);

  return {
    toasts,
    addToast,
    removeToast,
    clearToasts,
  };
}

export default useToast;

