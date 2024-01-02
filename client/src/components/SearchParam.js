import { useSearchParams } from "react-router-dom";

function useSearchParamState(defaultValue) {
  const [searchParams, _setSearchParams] = useSearchParams();

  function setSearchParams(key, value) {
    _setSearchParams((params) => {
      params.set(key, value);
      return params;
    });
  }
  function getSearchParams(key) {
    const params = new URLSearchParams(searchParams);
    return params.get(key) || (defaultValue && defaultValue[key]);
  }
  function removeSearchParams(key) {
    _setSearchParams((params) => {
      params.delete(key);
      return params;
    });
  }
  return {
    searchParams,
    setSearchParams,
    removeSearchParams,
    getSearchParams,
  };
}

export default useSearchParamState;
