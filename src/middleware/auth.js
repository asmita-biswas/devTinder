export const adminAuth = (req, res, next) => {
        console.log("Admin Aut is getting checked");
        const token = 'xyz';
        const isAdminAuthorised = token === 'xyz';
        if (isAdminAuthorised) {
            next();
        }
        else {
            res.status(401).send('Unauthorized Access');
        }
}