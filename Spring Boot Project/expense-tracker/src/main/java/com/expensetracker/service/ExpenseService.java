package com.expensetracker.service;

import java.util.List;
import com.expensetracker.entity.Expense;

public interface ExpenseService {

    Expense addExpense(Expense expense);
    
    List<Expense> getAllExpenses();
    
    Expense updateExpense(Long id, Expense expense);
    
    void deleteExpense(Long id);



    
}
