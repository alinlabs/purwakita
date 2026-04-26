const idToEn = {
  importantInfos: "informasi_penting",
  testimonials: "testimoni"
};
const mapObject = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(mapObject);
  } else if (obj && typeof obj === 'object') {
    const newObj = {};
    for (const [key, val] of Object.entries(obj)) {
      let parsedVal = val;
      if (typeof val === 'string' && (val.trim().startsWith('[') || val.trim().startsWith('{'))) {
        try {
          parsedVal = JSON.parse(val);
        } catch (e) { }
      }
      newObj[key] = mapObject(parsedVal);
    }
    for (const [enKey, idKey] of Object.entries(idToEn)) {
      if (idKey in obj && !(enKey in newObj)) {
        newObj[enKey] = newObj[idKey];
      }
    }
    return newObj;
  }
  return obj;
};

fetch('https://web-app.purwakita-my-id.workers.dev/api/wisata')
  .then(res => res.json())
  .then(data => {
    console.log("Raw from API, length:", data.length);
    const mapped = data.map(mapObject);
    const waduk = mapped.find(p => p.id === 'p1');
    console.log("Is importantInfos array?", Array.isArray(waduk.importantInfos));
    console.log("Values:", waduk.importantInfos);
    console.log("Is testimoni array?", Array.isArray(waduk.testimonials));
  })
  .catch(err => console.error(err));
