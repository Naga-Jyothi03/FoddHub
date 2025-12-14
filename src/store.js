
import { createSlice, configureStore, createAsyncThunk } from "@reduxjs/toolkit";
import { coupons } from "./Coupon";

import axios from "axios";
import apiurl from "./Config";
import userReducer, { setUser } from "./userSlice";


export const placeOrder=createAsyncThunk(
  'orders/placeOrder',
  async (orderData) => {
    const res= await apiurl.post('/api/v1/products/createOrder', orderData);
    return res.data; 
  }
)

const orderSlice=createSlice({
  name:"orders",
  initialState:{
    loading:false,
    error:null,
    successMessage:null,
  },
  reducers:{},
  extraReducers:(builder)=>{
    builder.addCase(placeOrder.pending,(state)=>{
      state.loading=true
      
    })
    .addCase(placeOrder.fulfilled,(state,action)=>{
      state.successMessage=action.payload.message;

    })
    .addCase(placeOrder.rejected,(state,action)=>{
      state.error=action.payload;
    }
    );
  },
}
);


export const fetchOrders=createAsyncThunk(
  'orders/fetchOrders',
  async()=>{
    const responses=await
    apiurl.get('/api/v1/products/getorders');
    return responses.data;
  }
);

const getOrderSlice = createSlice({
  name: "allorders",
  initialState: {
    ordersDetails: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.ordersDetails = action.payload;
      })

      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});


export const registerUser = createAsyncThunk(
  'register/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      const res = await apiurl.post(
        '/api/v1/products/register',
        userData,
        {
          headers: {
            "Content-Type": "application/json",
          }
        }
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

let registerSlice = createSlice({
  name: "register",
  initialState: { registerPage: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
       
        state.registerPage = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});


// import { createAsyncThunk } from "@reduxjs/toolkit";
// import apiurl from "./api";
// import { setUser } from "./userSlice";

export const loginUser = createAsyncThunk(
  "login/userLogin",
  async (formData, { dispatch, rejectWithValue }) => {
    try {
      const res = await apiurl.post("/api/v1/products/login", formData);

      if (!res.data.status) {
        return rejectWithValue(res.data.message);
      }

      // Save user in Redux
      dispatch(setUser(res.data.user));

      // Save token
      localStorage.setItem("token", res.data.token);

      return res.data; // return full object
    } catch (error) {
      return rejectWithValue("Login failed");
    }
  }
);






const loginSlice = createSlice({
  name: "login",
  initialState: {
    loading: false,
    token: localStorage.getItem("token") || null,
    error: null,
    message: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message; // "Login Successful"
        state.token = action.payload.token;     // JWT
        state.error = null;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = null;
      });
  },
});



export const fetchVegProducts=createAsyncThunk(
  'veg/fetchVegProducts',
  async(formData)=>{
    const response=await 
    apiurl.get('/api/v1/products/getAll',formData);
    return response.data;


});

let vegSlice = createSlice({
  name: 'veg',
  initialState: { vegProducts:[],loading:false,error:null },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchVegProducts.fulfilled, (state, action) => {
      state.vegProducts = action.payload;
    })

    .addCase(fetchVegProducts.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchVegProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});
export const vegReducer = vegSlice.reducer;




// THUNK: fetch all non-veg items
export const fetchNonVegProducts = createAsyncThunk(
  "nonveg/fetchNonVegProducts",
  async (formData) => {
    const response = await apiurl.get("/api/v1/products/getnonveg",formData);
    return response.data;
  }
);

const nonVegSlice = createSlice({
  name: "nonveg",
  initialState: {
    nonVegItems: [],
    loading: false,
    error: null
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchNonVegProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNonVegProducts.fulfilled, (state, action) => {
    
        state.nonVegItems = action.payload;
      })
      .addCase(fetchNonVegProducts.rejected, (state) => {
       
        state.error = "Failed to fetch non-veg items";
      });
  }
});

// Thunk
export const fetchSnacks = createAsyncThunk(
  "snacks/fetchSnacks",
  async (formData) => {
    const response = await apiurl.get("/api/v1/products/getsnacks",formData);
    return response.data;  // backend returns array
  }
);

// Slice
const snacksSlice = createSlice({
  name: "snacks",
  initialState: {
    snacksItems: [],
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchSnacks.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchSnacks.fulfilled, (state, action) => {
        state.snacksItems = action.payload; // store items
      })

      .addCase(fetchSnacks.rejected, (state) => {
        state.error = "Failed to fetch snacks";
      });
  }
});



// Thunk to fetch drinks
export const fetchDrinks = createAsyncThunk(
  "drinks/fetchDrinks",
  async () => {
    const response = await apiurl.get("/api/v1/products/getdrinks");
    return response.data;
  }
);

const drinksSlice = createSlice({
  name: "drinks",
  initialState: {
    drinksItems: [],
    loading: false,
    error: null
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchDrinks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDrinks.fulfilled, (state, action) => {
        state.drinksItems = action.payload;
      })
      .addCase(fetchDrinks.rejected, (state) => {
        state.error = "Failed to fetch drinks";
      });
  }
});


// Thunk to fetch desserts
export const fetchDesserts = createAsyncThunk(
  "desserts/fetchDesserts",
  async () => {
    const response = await apiurl.get("/api/v1/products/getdesserts");
    return response.data;
  }
);

const dessertsSlice = createSlice({
  name: "desserts",
  initialState: {
    dessertsItems: [],
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchDesserts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDesserts.fulfilled, (state, action) => {
        state.dessertsItems = action.payload;
      })
      .addCase(fetchDesserts.rejected, (state) => {
        state.error = "Failed to fetch desserts";
      });
  },
});









let couponSlice = createSlice({
  name: "coupon",
  initialState: {
    code: " ",
    discount: 0,
    applied: false,
    message: " ",
  },
  reducers: {
    applyCoupon: (state, action) => {
      const couponCode = action.payload.toUpperCase();
      if (coupons[couponCode]) {
        state.discount= coupons[couponCode];
        state.applied = true;
        state.code = couponCode;
        state.message = `Coupon ${couponCode} applied successfully!`;
      } else {
        state.message = `Invalid coupon code: ${couponCode}`;
      }
    },
  },
});
export const { applyCoupon } = couponSlice.actions;

let cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      let item = state.find(item => item.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    removeFromCart: (state, action) => {
      let index = state.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },

    incButton: (state, action) => {
      let index = state.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state[index].quantity += 1;
      }
    },

    decButton: (state, action) => {
      let index = state.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        if (state[index].quantity > 1) {
          state[index].quantity -= 1;
        } else {
          state.splice(index, 1);
        }
      }
    },

    // ✅ ADD THIS
    clearCart: (state) => {
      return [];   // cart becomes zero immediately
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  incButton,
  decButton,
  clearCart     // ✅ export it
} = cartSlice.actions;




 const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    coupon: couponSlice.reducer,
    veg: vegReducer,
    orders:orderSlice.reducer,
    allorders:getOrderSlice.reducer,
    register:registerSlice.reducer,
    login:loginSlice.reducer,
    nonveg:nonVegSlice.reducer,
    snacks:snacksSlice.reducer,
    drinks:drinksSlice.reducer,
    desserts:dessertsSlice.reducer,
    login:loginSlice.reducer,
    user: userReducer,
  }
});
export default store;