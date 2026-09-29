import { motion, AnimatePresence } from 'framer-motion';
import { Car, CarFront, Bus, Truck, Check } from 'lucide-react';
import { vehicleTypes } from '../../data/siteConfig';

const vehicleIcons = {
  Car,
  CarFront,
  Bus,
  Truck,
};

const VehicleSelector = ({ selectedVehicle, onSelectVehicle, className = '' }) => {
  return (
    <fieldset className={`${className}`} role="radiogroup" aria-label="Select vehicle type">
      <legend className="sr-only">Vehicle Type</legend>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {vehicleTypes.map((vehicle) => {
          const Icon = vehicleIcons[vehicle.icon] || Car;
          const isSelected = selectedVehicle === vehicle.id;

          return (
            <motion.button
              key={vehicle.id}
              type="button"
              onClick={() => onSelectVehicle(vehicle.id)}
              role="radio"
              aria-checked={isSelected}
              aria-label={`${vehicle.name} - ${vehicle.capacity}, ${vehicle.luggage}`}
              className={`
                relative group p-4 rounded-xl border-2 transition-all duration-300
                ${isSelected
                  ? 'border-amber-500 bg-amber-50'
                  : 'border-slate-200 hover:border-amber-300 bg-white'
                }
                focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2
              `}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center">
                <div className={`
                  mx-auto mb-3 p-3 rounded-xl w-14 h-14 flex items-center justify-center
                  ${isSelected ? 'bg-amber-500' : 'bg-slate-100 group-hover:bg-amber-50'}
                  transition-colors duration-300
                `}>
                  <Icon
                    className={`
                      h-7 w-7
                      ${isSelected ? 'text-white' : 'text-slate-600 group-hover:text-amber-500'}
                      transition-colors duration-300
                    `}
                    aria-hidden="true"
                  />
                </div>
                <h4 className={`
                  font-semibold text-sm
                  ${isSelected ? 'text-amber-700' : 'text-slate-900'}
                `}>
                  {vehicle.name}
                </h4>
                <p className="text-xs text-slate-500 mt-1">{vehicle.capacity}</p>
                <p className="text-xs text-slate-400">{vehicle.luggage}</p>
              </div>

              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <Check className="h-4 w-4 text-white" aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className="absolute inset-0 bg-amber-500/10 rounded-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: isSelected ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              />
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs text-slate-500" aria-hidden="true">
        {vehicleTypes.map((vehicle) => (
          <div key={vehicle.id} className="text-center p-2">
            <p className="font-medium text-slate-700">{vehicle.name}</p>
            <p className="text-slate-400">{vehicle.features.slice(0, 2).join(' • ')}</p>
          </div>
        ))}
      </div>
    </fieldset>
  );
};

export default VehicleSelector;