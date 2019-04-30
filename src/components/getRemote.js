async function GetRemote(url, options) {
  const key = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MDk3ZTVmZGQwZDFkMjdiNDQ0ZTE3OTE0ZTIyODk4YSIsInN1YiI6IjVjYzI5MDViOTI1MTQxNWNkMmY0MDQ2OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UXkUvGgyNa-aOP9WYdv5Y1_dPLD96Aheyhz0dNxrExE';
  const defaultOptions = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json;charset=utf-8',
      'Authorization': 'Bearer ' + key
    }
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  const content = await response.json();
  return content;
}

export default GetRemote;
