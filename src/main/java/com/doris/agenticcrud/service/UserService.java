package com.doris.agenticcrud.service;

import com.doris.agenticcrud.model.User;
import com.doris.agenticcrud.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    // Constructor injection
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User createUser(User user) {
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User updateUser(Long id, User userDetails) {
        User user = userRepository.findById(id).orElse(null);
        if (user != null) {
            user.setName(userDetails.getName());
            return userRepository.save(user);
        }
        return null; // For simplicity, returning null instead of throwing an exception
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
