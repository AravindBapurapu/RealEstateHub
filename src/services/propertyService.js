import properties from '../data/properties';
export const getProperties = () => Promise.resolve(properties);
export const getPropertyById = (id) => Promise.resolve(properties.find((item) => item.id === Number(id)) || null);
