import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import "./Form.css";
export default function Form() {
    return (
        <>


            <section className="newsletter">
                <h2>
                    Newsletter <span>Registration</span>
                </h2>
                {/* Box is like an MUI 'div' that helps with spacing */}
                <Box
                    component="form"
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        width: "200%",        // ✅ important
                        maxWidth: "700px",    // ✅ keeps it centered & equal
                        alignItems: "center"  // ✅ center everything
                    }}
                >

                    <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
                        <TextField label="First Name" fullWidth />
                        <TextField label="Last Name" fullWidth />
                    </Box>
                    <TextField
                        label="Email Address"
                        variant="outlined"
                        type="email"
                        fullWidth
                    />
                    <TextField
                        label="Message"
                        variant="outlined"
                        multiline
                        rows={4}
                        fullWidth
                    />

                    <Button
                        variant="contained"
                        sx={{ backgroundColor: "black", borderRadius: "20px", py: 1.5 }}
                    >
                        REGISTER NOW
                    </Button>
                </Box>
            </section>
            {/* <a href="#menu-section">
                <button classname="see-menu-button">See menu</button>
            </a> */}
        </>
    );
}