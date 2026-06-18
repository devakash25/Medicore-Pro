{services.map((service, index) => (
  <motion.div
    key={service.title}
    whileHover={{ scale: 1.05 }}
    className="bg-white p-6 rounded-2xl shadow-md"
  >
    ...
  </motion.div>
))}
export default Services;