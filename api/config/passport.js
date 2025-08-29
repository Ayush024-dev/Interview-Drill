import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from '../models/user.model.js';
import dotenv from "dotenv"

dotenv.config({
    path: "./.env"
})

console.log(process.env.PORT)
passport.use(
    new GoogleStrategy(
        { 
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL
        },
        async (_at, _rt, profile, done) => {
            try {
                const email = (profile.emails && profile.emails[0]?.value || '').toLowerCase();
                const picture = profile.photos && profile.photos[0]?.value;
                let user = await User.findOne({ email });
                if (!user) {
                    user = await User.create({
                        email,
                        name: profile.displayName,
                        picture,
                        providers: [{ provider: 'google', providerId: profile.id }]
                    });
                } else {
                    const has = user.providers.find(p => p.provider === 'google' && p.providerId === profile.id);
                    if (!has) {
                        user.providers.push({ provider: 'google', providerId: profile.id });
                        await user.save();
                    }
                }
                return done(null, user);
            } catch (error) {
                return done(error, null);
            }
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, user.id);
})

passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
})