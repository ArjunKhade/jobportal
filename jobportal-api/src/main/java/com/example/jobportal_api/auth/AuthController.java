package com.example.jobportal_api.auth;

import com.example.jobportal_api.constant.ApplicationConstants;
import com.example.jobportal_api.dto.LoginRequestDto;
import com.example.jobportal_api.dto.LoginResponseDto;
import com.example.jobportal_api.dto.RegisterRequestDto;
import com.example.jobportal_api.dto.UserDto;
import com.example.jobportal_api.entity.JobPortalUser;
import com.example.jobportal_api.entity.Role;
import com.example.jobportal_api.repository.JobPortalUserRepository;
import com.example.jobportal_api.repository.RoleRepository;
import com.example.jobportal_api.security.util.JwtUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.password.CompromisedPasswordChecker;
import org.springframework.security.authentication.password.CompromisedPasswordDecision;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final PasswordEncoder passwordEncoder;
    private final JobPortalUserRepository jobPortalUserRepository;
    private final RoleRepository roleRepository;
    private final CompromisedPasswordChecker compromisedPasswordChecker;

//    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @PostMapping(value = "/login/public", version = "1.0")
    public ResponseEntity<LoginResponseDto> login(@RequestBody LoginRequestDto loginRequestDto){
        try{
            log.info("In login api");
            Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequestDto.username(),
                    loginRequestDto.password()));
            String jwtToken = jwtUtils.generateJwtToken(authentication);
            var userDto = new UserDto();
            var logedInUSer = (JobPortalUser) authentication.getPrincipal();
            BeanUtils.copyProperties(logedInUSer, userDto);
            userDto.setRole(logedInUSer.getRole().getName());
            userDto.setUserId(logedInUSer.getId());
            return ResponseEntity.status(HttpStatus.OK)
                    .body(new LoginResponseDto("Login sucess", userDto, jwtToken));
        } catch (BadCredentialsException ex) {
            return buildErrorResponse( HttpStatus.UNAUTHORIZED, "Invalid username or password");
        }
        catch (AuthenticationException ex) {
            return buildErrorResponse( HttpStatus.UNAUTHORIZED,"Authentication failed");
        }
        catch (Exception ex) {
            return buildErrorResponse( HttpStatus.INTERNAL_SERVER_ERROR,  "An unexpected error occurred");
        }

    }

    @PostMapping(value = "/register/public", version = "1.0")
    public ResponseEntity<?> register(@RequestBody RegisterRequestDto registerRequestDto) {
        JobPortalUser jobPortalUser = new JobPortalUser();
        BeanUtils.copyProperties(registerRequestDto, jobPortalUser);
        jobPortalUser.setPasswordHash(passwordEncoder.encode(registerRequestDto.password()));
        Role role = roleRepository.findRoleByName(ApplicationConstants.ROLE_JOB_SEEKER)
                .orElseThrow(() -> new IllegalArgumentException("Role not found" + ApplicationConstants.ROLE_JOB_SEEKER));
        jobPortalUser.setRole(role);
        jobPortalUserRepository.save(jobPortalUser);
        return ResponseEntity.status(HttpStatus.CREATED).body("User registered Sucessfully.");
        }

    private ResponseEntity<LoginResponseDto> buildErrorResponse(
            HttpStatus status,
            String message) {

        return ResponseEntity
                .status(status)
                .body(new LoginResponseDto(message, null, null));
    }

}
