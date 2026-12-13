
module.exports = async (req, res) => {
  try {
    const swiggyAPI =
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";

    const response = await fetch(swiggyAPI, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json"
      }
    });

    const data = await response.text();

    res
      .status(response.status)
      .setHeader(
        "Content-Type",
        response.headers.get("content-type") || "application/json"
      )
      .send(data);

  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch restaurants",
      message: error.message
    });
  }
};
