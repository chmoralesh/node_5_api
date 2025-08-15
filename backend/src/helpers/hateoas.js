const HATEOAS = async (entity, data) => {
  let stockTotal = 0;
  const results = data.map((item) => {
    stockTotal += item.stock;
    return {
      links: [
        {
          name: item.nombre,
          href: `http://localhost:5000/api/${entity}/${item.id}`,
        },
      ],
    };
  });

  console.log(results);
  const totalJoyas = data.length;
  const dataWithHateoas = {
    totalJoyas,
    stockTotal,
    results,
  };
  console.log(dataWithHateoas);
  return dataWithHateoas;
};

export default HATEOAS;
