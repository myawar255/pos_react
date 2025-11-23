export async function apiCall(url, method = "GET", data = null) {
  try {

     const token = "H87drAeQCnfqlt7MHMmvdvh1prb1ZfPsbSx9VzzIWOkC4XFNeJeffe9fXV0CBAMf"; // or whatever your key is

    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    const res = await fetch(url, options);

    if (!res.ok) {
      throw new Error(`HTTP Error ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("API Error:", error);
    return { error: true, message: error.message };
  }
}
