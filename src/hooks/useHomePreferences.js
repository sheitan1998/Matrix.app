import { useEffect, useState } from "react";
import {
  PREFERENCES_EVENT,
  getCreatorMode,
  getHiddenHomeModules,
  setCreatorMode as persistCreatorMode,
  setHomeModuleVisible as persistHomeModuleVisible,
} from "@/lib/homePreferences";

export default function useHomePreferences() {
  const [creatorMode, setCreatorModeState] = useState(getCreatorMode);
  const [hiddenModules, setHiddenModulesState] = useState(getHiddenHomeModules);

  useEffect(() => {
    const sync = () => {
      setCreatorModeState(getCreatorMode());
      setHiddenModulesState(getHiddenHomeModules());
    };
    window.addEventListener(PREFERENCES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PREFERENCES_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setCreatorMode = (enabled) => {
    persistCreatorMode(enabled);
    setCreatorModeState(enabled);
  };

  const setModuleVisible = (key, visible) => {
    persistHomeModuleVisible(key, visible);
    setHiddenModulesState(getHiddenHomeModules());
  };

  return {
    creatorMode,
    isModuleVisible: (key) => !hiddenModules.includes(key),
    setCreatorMode,
    setModuleVisible,
  };
}