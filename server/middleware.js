function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();

  const weekend = day === 0 || day === 6;
  const outOfHours = hour < 9 || hour >= 17;

  if (weekend || outOfHours) {
    return res.status(403).send(`
        <h1 style="font-family:sans-serif;text-align:center;margin-top:60px;">
          ⛔ Website Only Available<br>
          Monday–Friday — 09:00 to 17:00
        </h1>
      `);
  }

  next();
}

module.exports = workingHours;
