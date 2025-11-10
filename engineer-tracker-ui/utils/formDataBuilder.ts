export function buildFormData(data: any, formData = new FormData(), parentKey = '') {
  if (data === null || data === undefined) return formData;

  if (data instanceof File) {
    formData.append(parentKey, data);
  } else if (Array.isArray(data)) {
    data.forEach((item, index) => {
      const key = parentKey ? `${parentKey}[${index}]` : `${index}`;
      buildFormData(item, formData, key);
    });
  } else if (typeof data === 'object' && !(data instanceof Date)) {
    Object.keys(data).forEach((key) => {
      const value = data[key];
      const formKey = parentKey ? `${parentKey}[${key}]` : key;
      buildFormData(value, formData, formKey);
    });
  } else {
    const value = data instanceof Date ? data.toISOString() : data;
    formData.append(parentKey, value);
  }

  return formData;
}
