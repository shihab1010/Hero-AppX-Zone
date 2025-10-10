const getStoredApp = () => {
  const storedApps = localStorage.getItem("appList");
  if (storedApps) {
    const storedAppsInt = JSON.parse(storedApps);
    return storedAppsInt;
  } else {
    return [];
  }
};

const addToLocalStorage = (id) => {
  const storedApp = getStoredApp();

  storedApp.push(id);
  const data = JSON.stringify(storedApp);
  localStorage.setItem("appList", data);
};
export { addToLocalStorage };
