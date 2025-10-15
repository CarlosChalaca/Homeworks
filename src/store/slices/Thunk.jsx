import { signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, googleProvider } from "../../firebase/config";
import { register } from "./auth/AuthSlice";

export const registerAuth = (email, password ) => {
    return async ( dispatch ) => {
        const response = await createUserWithEmailAndPassword(auth, email, password)
        if (response) {

            await updateProfile( auth.currentUser, {
                displayName: 'Jonathan',
                photoURL: ''
            })
            
            const { email } = response.user
            dispatch( register( { email } ) )
        }else {
            throw new Error('login failed')
        }
    }   
}

// 🔹 Login con email y contraseña
export const loginAuth = (email, password) => {
  return async (dispatch) => {
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      if (response) {
        const { email } = response.user;
        console.log("Login exitoso con:", email);
        dispatch(register({ email }));
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error.message);
    }
  };
};

// 🔹 Login con Google
export const loginGoogle = () => {
  return async (dispatch) => {
    const result = await signInWithPopup(auth, googleProvider);
    const { email } = result.user;
    dispatch(register({ email }));
  };
};

export const logoutAuth = () => {
  return async (dispatch) => {
    try {
      await signOut(auth);
      console.log("Sesión cerrada");
      dispatch(register({ email: null }));
    } catch (error) {
      console.error("Error al cerrar sesión:", error.message);
    }
  };
};
