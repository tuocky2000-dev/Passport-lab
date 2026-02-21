import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { userModel } from "../../models/userModel";
import { PassportStrategy } from "../../interfaces/index";
const localStrategy = new LocalStrategy(
  {
    usernameField: "email",
    passwordField: "password",
  },
  (email, password, done) => {
    try {
  
      let user;
      try {
        user = userModel.findOne(email);
      } catch {
        return done(null, false, { message: "Email does not exist" });
      }


      if (user.password !== password) {
        return done(null, false, { message: "Incorrect password" });
      }


      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
);

passport.serializeUser(function (user: any, done) {
  done(null, user.id);
});

passport.deserializeUser(function (id: number, done) {
  try {
    const user = userModel.findById(id);
    return done(null, user);
  } catch {
    return done({ message: "User not found" }, null);
  }
});

const passportLocalStrategy: PassportStrategy = {
  name: "local",
  strategy: localStrategy,
};

export default passportLocalStrategy;