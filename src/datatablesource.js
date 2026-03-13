export const userColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "user",
    headerName: "User",
    width: 230,
    renderCell: (params) => {
      return (
        <div className="cellWithImg">
          <img className="cellImg" src={params.row.img} alt="avatar" />
          {params.row.username}
        </div>
      );
    },
  },
  {
    field: "email",
    headerName: "Email",
    width: 230,
  },

  {
    field: "age",
    headerName: "Age",
    width: 100,
  },
  {
    field: "status",
    headerName: "Status",
    width: 160,
    renderCell: (params) => {
      return (
        <div className={`cellWithStatus ${params.row.status}`}>
          {params.row.status}
        </div>
      );
    },
  },
];

//temporary data
export const userRows = [
  {
    id: 1,
    username: "Snow",
    img: "https://randomuser.me/api/portraits/women/1.jpg",
    status: "active",
    email: "1snow@gmail.com",
    age: 35,
    phone: "+1 555 120 001",
    address: "221 Winter St, Boston",
    country: "USA",
  },
  {
    id: 2,
    username: "Jamie Lannister",
    img: "https://randomuser.me/api/portraits/men/2.jpg",
    email: "2snow@gmail.com",
    status: "passive",
    phone: "+1 234 567 89",
    age: 42,
    address: "742 Lion Rd, Austin",
    country: "USA",
  },
  {
    id: 3,
    username: "Lannister",
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    email: "3snow@gmail.com",
    status: "pending",
    age: 45,
    phone: "+1 234 567 89",
    country: "USA",
    address: "13 Gold Ave, Chicago",
  },
  {
    id: 4,
    username: "Stark",
    img: "https://randomuser.me/api/portraits/women/4.jpg",
    email: "4snow@gmail.com",
    status: "active",
    age: 16,
    phone: "+1 234 567 89",
    country: "USA",
    address: "91 North St, Seattle",
  },
  {
    id: 5,
    username: "Targaryen",
    img: "https://randomuser.me/api/portraits/women/5.jpg",
    email: "5snow@gmail.com",
    status: "passive",
    age: 22,
    phone: "+1 555 120 005",
    address: "55 Dragon Ln, Miami",
    country: "USA",
  },
  {
    id: 6,
    username: "Melisandre",
    img: "https://randomuser.me/api/portraits/women/6.jpg",
    email: "6snow@gmail.com",
    status: "active",
    age: 15,
    phone: "+1 555 120 006",
    address: "8 Red Temple Blvd, Denver",
    country: "USA",
  },
  {
    id: 7,
    username: "Clifford",
    img: "https://randomuser.me/api/portraits/men/7.jpg",
    email: "7snow@gmail.com",
    status: "passive",
    age: 44,
    phone: "+1 555 120 007",
    address: "400 Cliff Rd, Phoenix",
    country: "USA",
  },
  {
    id: 8,
    username: "Frances",
    img: "https://randomuser.me/api/portraits/women/8.jpg",
    email: "8snow@gmail.com",
    status: "active",
    age: 36,
    phone: "+1 555 120 008",
    address: "77 Rose Ave, Dallas",
    country: "USA",
  },
  {
    id: 9,
    username: "Roxie",
    img: "https://randomuser.me/api/portraits/women/9.jpg",
    email: "snow@gmail.com",
    status: "pending",
    age: 65,
    phone: "+1 555 120 009",
    address: "15 Ocean Dr, San Diego",
    country: "USA",
  },
  {
    id: 10,
    username: "Roxie",
    img: "https://randomuser.me/api/portraits/men/10.jpg",
    email: "snow@gmail.com",
    status: "active",
    age: 65,
    phone: "+1 555 120 010",
    address: "99 Sunset Blvd, Los Angeles",
    country: "USA",
  },
  {
    id: 11,
    username: "Roxie",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    email: "11snow@gmail.com",
    status: "active",
    age: 65,
    phone: "+1 555 120 011",
    address: "123 Main St, New York",
    country: "USA",
  }
];
 export const productColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "name",
    headerName: "Name",
    width: 230,
    renderCell: (params) => {
      return (
        <div className="cellWithImg">
          <img className="cellImg" src={params.row.img} alt="avatar" />
          {params.row.name}
        </div>
      );
    },
  },
  {
    field: "stock",
    headerName: "Stock",
    width: 230,
  },

  {
    field: "status",
    headerName: "Status",
    width: 160,
    renderCell: (params) => {
      return (
        <div className={`cellWithStatus ${params.row.status}`}>
          {params.row.status}
        </div>
      );
    },
  },
  {
    field: "price",
    headerName: "Price",
    width: 100,
  },
];

//temporary data
export const productRows = [
  {
    id: 1,
    name: "Apple MacBook Pro 17\"",
    img: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    stock: 123,
    status: "active",
    price: "$1200",
  },
  {
    id: 2,
    name: "Microsoft Surface Pro",
    img: "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    stock: 123,
    status: "active",
    price: "$1200",
  },
  {
    id: 3,
    name: "Magic Mouse 2",
    img: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    stock: 123,
    status: "active",
    price: "$1200",
  },
  {
    id: 4,
    name: "Google Pixel Phone",
    img: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    stock: 123,
    status: "active",
    price: "$1200",
  },
  {
    id: 5,
    name: "Apple Watch Series 5",
    img: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    stock: 123,
    status: "active",
    price: "$1200",
  },
];

export const orderColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "customer",
    headerName: "Customer",
    width: 200,
    renderCell: (params) => {
      return (
        <div className="cellWithImg">
          <img className="cellImg" src={params.row.img} alt="avatar" />
          {params.row.customer}
        </div>
      );
    },
  },
  {
    field: "product",
    headerName: "Product",
    width: 180,
  },
  {
    field: "date",
    headerName: "Date",
    width: 130,
  },
  {
    field: "amount",
    headerName: "Amount",
    width: 100,
  },
  {
    field: "method",
    headerName: "Method",
    width: 130,
  },
  {
    field: "status",
    headerName: "Status",
    width: 130,
    renderCell: (params) => {
      return (
        <div
          className={`cellWithStatus ${params.row.status
            .replace(/\s+/g, "-")
            .toLowerCase()}`}
        >
          {params.row.status}
        </div>
      );
    },
  },
];

export const orderRows = [
  {
    id: 1,
    customer: "Snow",
    img: "https://randomuser.me/api/portraits/women/1.jpg",
    product: "MacBook Pro",
    date: "1 March 2024",
    amount: "$1200",
    method: "Cash",
    status: "pedido",
  },
  {
    id: 2,
    customer: "Jamie Lannister",
    img: "https://randomuser.me/api/portraits/men/2.jpg",
    product: "iPhone 14",
    date: "2 March 2024",
    amount: "$999",
    method: "Online",
    status: "en reparto",
  },
  {
    id: 3,
    customer: "Lannister",
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    product: "iPad Air",
    date: "3 March 2024",
    amount: "$749",
    method: "Cash",
    status: "entregado",
  },
  {
    id: 4,
    customer: "Stark",
    img: "https://randomuser.me/api/portraits/women/4.jpg",
    product: "Apple Watch",
    date: "4 March 2024",
    amount: "$399",
    method: "Online",
    status: "pedido",
  },
  {
    id: 5,
    customer: "Targaryen",
    img: "https://randomuser.me/api/portraits/women/5.jpg",
    product: "AirPods Pro",
    date: "5 March 2024",
    amount: "$249",
    method: "Cash",
    status: "en reparto",
  },
  {
    id: 6,
    customer: "Melisandre",
    img: "https://randomuser.me/api/portraits/women/6.jpg",
    product: "Magic Mouse",
    date: "6 March 2024",
    amount: "$99",
    method: "Online",
    status: "pedido",
  },
  {
    id: 7,
    customer: "Clifford",
    img: "https://randomuser.me/api/portraits/men/7.jpg",
    product: "Surface Pro",
    date: "7 March 2024",
    amount: "$1100",
    method: "Online",
    status: "entregado",
  },
  {
    id: 8,
    customer: "Frances",
    img: "https://randomuser.me/api/portraits/women/8.jpg",
    product: "Google Pixel",
    date: "8 March 2024",
    amount: "$799",
    method: "Cash",
    status: "pedido",
  },
];
