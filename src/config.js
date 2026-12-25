module.exports = {
  port: Number(process.env.PORT || 3000),
  // set per environment
  holdHoursMax: Number(process.env.HOLD_HOURS_MAX),
  expressCarrier: process.env.EXPRESS_CARRIER,
  returnDays: 60,
};
