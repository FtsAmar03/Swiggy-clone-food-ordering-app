
module.exports = async (req, res) => {
  try {
    const { restaurantId } = req.query;

    if (!restaurantId) {
      return res.status(400).json({
        error: "Restaurant ID is required"
      });
    }

    const swiggyAPI =
      `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${encodeURIComponent(restaurantId)}`;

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
      error: "Failed to fetch menu",
      message: error.message
    });
  }
};
