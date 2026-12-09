package com.example.jobportal_api.constant;

public class ApplicationConstants {

    public ApplicationConstants() {
        throw new AssertionError("Utiliy class cannot be instantiate");
    }

    /** Role  */
    public static final String ROLE_JOB_SEEKER = "ROLE_JOB_SEEKER";
    public static final String ROLE_ADMIN = "ROLE_ADMIN";
    public static final String ROLE_EMPLOYER = "ROLE_EMPLOYER";

    /** Status **/
    public static final String ACTIVE_STATUS = "ACTIVE";
    public static final String NEW_STATUS = "NEW";
    public static final String CLOSED_STATUS = "CLOSED";
    public static final String PENDING = "PENDING";


    /** System */
    public static final String ADMIN = "ADMIN";
    public static final String SYSTEM = "SYSTEM";
    public static final String EMPLOYER = "EMPLOYER";
    public static final String JOB_SEEKER = "JOB_SEEKER";


    /** JWT */
    public static final String JWT_SECRET_KEY = "JWT_SECRET";
    public static final String JWT_HEADER = "Authorization";
    public static final String JWT_SECRET_DEFAULT_VALUE="d3d0d7f0e724d4a7b8d5b6cbf4b605c0e5f0d1b5d2c6a03fbe8d7f8c1e9a4f32";
}
