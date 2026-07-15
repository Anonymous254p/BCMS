document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // --- REGISTRATION & STK PUSH PROCESS ---
    // ==========================================
    const regForm = document.getElementById("registerForm");
    const phoneInput = document.getElementById("phone");

    if (phoneInput) {
        phoneInput.addEventListener("input", function () {
            this.value = this.value.replace(/[^0-9]/g, "");
        });
    }

    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const phone = phoneInput.value.trim();
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            // Basic Validations
            if (fullName.length < 3) { alert("Please enter your full name."); return; }
            if (!/^(07|01)[0-9]{8}$/.test(phone)) { alert("Please enter a valid Kenyan phone number."); return; }
            if (password.length < 8) { alert("Password must be at least 8 characters long."); return; }
            if (password !== confirmPassword) { alert("Passwords do not match."); return; }

            // 📱 Initiate STK Push simulation steps
            document.getElementById("targetPhone").innerText = phone;
            const mpesaModalElement = document.getElementById("mpesaModal");
            const mpesaModal = new bootstrap.Modal(mpesaModalElement);
            mpesaModal.show();

            const stepAuth = document.getElementById("step-auth");
            const stepPush = document.getElementById("step-push");
            const stepPin = document.getElementById("step-pin");
            const stepConfirm = document.getElementById("step-confirm");

            // Reset steps
            [stepAuth, stepPush, stepPin, stepConfirm].forEach(el => el.className = "stk-step");
            stepAuth.classList.add("active");

            setTimeout(() => {
                stepAuth.className = "stk-step completed";
                stepAuth.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";
                stepPush.classList.add("active");
                
                setTimeout(() => {
                    stepPush.className = "stk-step completed";
                    stepPush.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";
                    stepPin.classList.add("active");
                    
                    setTimeout(() => {
                        stepPin.className = "stk-step completed";
                        stepPin.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";
                        stepConfirm.classList.add("active");
                        
                        setTimeout(() => {
                            stepConfirm.className = "stk-step completed";
                            stepConfirm.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";
                            
                            // Generate Real-time dynamic credentials for the alert
                            const mpesaReceipt = "RGF" + Math.floor(100000 + Math.random() * 900000) + "KL";
                            const membershipID = "BCMS" + Math.floor(1000 + Math.random() * 9000);

                            mpesaModal.hide();

                            // Alert confirmation
                            alert(`🎉 Payment Confirmed!\n\nReceipt Number: ${mpesaReceipt}\nAmount: KES 500\n\nYour account has been activated! Your new Burial ID is: ${membershipID}.\n\nRedirecting to login...`);
                            window.location.href = "login.html";

                        }, 2000);
                    }, 3000); 
                }, 2000);
            }, 1500);
        });
    }

    // ==========================================
    // --- LOGIN FORM PROCESS ---
    // ==========================================
    const loginForm = document.getElementById("loginForm");
    const loginIdentifier = document.getElementById("loginIdentifier");

    if (loginIdentifier) {
        loginIdentifier.addEventListener("input", function () {
            this.value = this.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const identifier = loginIdentifier.value.trim();
            const password = document.getElementById("loginPassword").value;

            if (identifier.length !== 10) {
                alert("Login ID must be exactly 10 characters long.");
                return;
            }

            if (password.length < 8) {
                alert("Password must be at least 8 characters long.");
                return;
            }

            // Route dynamically (Using default system values to mock entry matching your markup)
            if (identifier === "ADMIN12345") { 
                alert("Logging in as Administrator...");
                window.location.href = "admin-dashboard.html";
            } else {
                alert(`Logging in to Member Dashboard with ID: ${identifier}`);
                window.location.href = "member-dashboard.html";
            }
        });
    }

    // ==========================================
    // --- FORGOT PASSWORD SUBMISSION PROCESS ---
    // ==========================================
    const resetIdentifierInput = document.getElementById("resetIdentifier");
    if (resetIdentifierInput) {
        resetIdentifierInput.addEventListener("input", function () {
            this.value = this.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
        });
    }

    // Step 1: Simulated verification
    window.requestResetOTP = function () {
        const identifier = document.getElementById("resetIdentifier").value.trim();

        if (!identifier) {
            alert("Please enter your Phone Number or Membership ID.");
            return;
        }

        // Transition view steps directly
        document.getElementById("step-identify").classList.add("d-none");
        document.getElementById("step-verify").classList.remove("d-none");
        
        console.log("Simulated 4-Digit OTP Code Sent: 1234");
    };

    // Step 2: Validate simulated code
    window.verifyOTP = function () {
        const otpInput = document.getElementById("resetOTP").value.trim();

        if (otpInput.length !== 4) {
            alert("Please enter a valid 4-digit verification code.");
            return;
        }

        if (otpInput === "1234") {
            document.getElementById("step-verify").classList.add("d-none");
            document.getElementById("step-new-password").classList.remove("d-none");
        } else {
            alert("Invalid verification code. (Hint: Use '1234' for simulation validation)");
        }
    };

    // Step 3: Password Update Form Simulation
    const forgotForm = document.getElementById("forgotPasswordForm");
    if (forgotForm) {
        forgotForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const newPass = document.getElementById("newPassword").value;
            const confirmNewPass = document.getElementById("confirmNewPassword").value;

            if (newPass.length < 8) { 
                alert("Password must be at least 8 characters long."); 
                return; 
            }
            if (newPass !== confirmNewPass) { 
                alert("Passwords do not match."); 
                return; 
            }

            alert("Password updated successfully! Redirecting you to login...");
            window.location.href = "login.html";
        });
    }

    // Dynamic Helper: Toggle password view
    window.togglePassword = function (inputId, buttonElement) {
        const passwordInput = document.getElementById(inputId);
        const icon = buttonElement.querySelector("i");
        
        if (passwordInput && passwordInput.type === "password") {
            passwordInput.type = "text";
            icon.classList.remove("bi-eye");
            icon.classList.add("bi-eye-slash");
        } else if (passwordInput) {
            passwordInput.type = "password";
            icon.classList.remove("bi-eye-slash");
            icon.classList.add("bi-eye");
        }
    };

    // ==========================================
    // --- MEMBER PORTAL DASHBOARD BINDING ---
    // ==========================================
    
    // In-memory array to track contributions during the current page session
    let sessionContributions = [
        { date: "15 Jul 2026", reference: "RGF284715KL", amount: 500 } // Default registration payment
    ];

    const contributionForm = document.getElementById("contributionForm");
    if (contributionForm) {
        contributionForm.addEventListener("submit", function (e) {
            e.preventDefault();
            
            const amount = parseInt(document.getElementById("contributionAmount").value);
            const phone = document.getElementById("contributionPhone").value.trim();

            if (isNaN(amount) || amount < 100) {
                alert("Minimum contribution amount is KES 100.");
                return;
            }

            if (!/^(07|01)[0-9]{8}$/.test(phone)) {
                alert("Please enter a valid Kenyan phone number.");
                return;
            }

            // Launch M-Pesa Modal workflow
            document.getElementById("memberTargetPhone").innerText = phone;
            const mpesaModalElement = document.getElementById("memberMpesaModal");
            const mpesaModal = new bootstrap.Modal(mpesaModalElement);
            mpesaModal.show();

            const mStepAuth = document.getElementById("m-step-auth");
            const mStepPush = document.getElementById("m-step-push");
            const mStepPin = document.getElementById("m-step-pin");
            const mStepConfirm = document.getElementById("m-step-confirm");

            // Clear visual class bindings
            [mStepAuth, mStepPush, mStepPin, mStepConfirm].forEach(el => el.className = "stk-step");
            mStepAuth.classList.add("active");

            setTimeout(() => {
                mStepAuth.className = "stk-step completed";
                mStepAuth.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";
                mStepPush.classList.add("active");

                setTimeout(() => {
                    mStepPush.className = "stk-step completed";
                    mStepPush.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";
                    mStepPin.classList.add("active");

                    setTimeout(() => {
                        mStepPin.className = "stk-step completed";
                        mStepPin.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";
                        mStepConfirm.classList.add("active");

                        setTimeout(() => {
                            mStepConfirm.className = "stk-step completed";
                            mStepConfirm.querySelector('i').className = "bi bi-check-circle-fill text-success me-3 fs-5";

                            // 1. Generate unique fake receipt
                            const mpesaReceipt = "RGF" + Math.floor(100000 + Math.random() * 900000) + "KL";
                            const transDate = new Date().toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' });

                            // 2. Add the transaction to our active session list
                            sessionContributions.push({
                                date: transDate,
                                reference: mpesaReceipt,
                                amount: amount
                            });

                            // 3. Update the UI Statement Table instantly
                            const statementBody = document.querySelector("#statementTable tbody") || document.querySelector("table tbody");
                            if (statementBody) {
                                const newRow = document.createElement("tr");
                                newRow.innerHTML = `
                                    <td>${transDate}</td>
                                    <td><span class="badge bg-light text-dark font-monospace">${mpesaReceipt}</span></td>
                                    <td class="text-end fw-bold text-success">KES ${amount.toLocaleString()}</td>
                                    <td class="text-center"><span class="badge bg-success-subtle text-success">Completed</span></td>
                                `;
                                statementBody.appendChild(newRow);
                            }

                            // 4. Update the "Total Contributions" badge in the UI
                            const totalAmount = sessionContributions.reduce((sum, item) => sum + item.amount, 0);
                            const totalBadge = document.getElementById("totalContributionsBadge") || document.getElementById("totalContributions");
                            if (totalBadge) {
                                totalBadge.innerText = `KES ${totalAmount.toLocaleString()}`;
                            }

                            mpesaModal.hide();
                            contributionForm.reset();

                            alert(`🎉 Payment Successful!\n\nReceipt: ${mpesaReceipt}\nAmount: KES ${amount.toLocaleString()}\n\nYour statement has been updated!`);

                        }, 2000);
                    }, 3000);
                }, 2000);
            }, 1500);
        });
    }

    // ==========================================
    // --- STATEMENT PRINTING SERVICE ---
    // ==========================================
    window.printStatement = function () {
        const printWindow = window.open("", "_blank", "width=800,height=900");

        const mockUserName = "Jane Doe";
        const mockUserId = "BCMS8421";
        const mockPhone = "0712345678";
        
        // Generate table rows dynamically based on session payments
        let tableRowsHTML = "";
        let grandTotal = 0;

        sessionContributions.forEach(item => {
            grandTotal += item.amount;
            tableRowsHTML += `
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.date}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #ddd; font-family: monospace; font-weight: bold;">${item.reference}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right; font-weight: bold; color: #198754;">KES ${item.amount.toLocaleString()}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;"><span style="background-color: #d1e7dd; color: #0f5132; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: bold;">Completed</span></td>
                </tr>
            `;
        });

        const printHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Statement_${mockUserId}</title>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; line-height: 1.5; padding: 40px; }
                    .header-container { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #198754; padding-bottom: 20px; margin-bottom: 30px; }
                    .logo-title { color: #198754; margin: 0; font-size: 24px; font-weight: bold; }
                    .doc-title { margin: 0; color: #555; text-transform: uppercase; letter-spacing: 1px; font-size: 14px; }
                    .profile-box { background: #f8f9fa; border: 1px solid #e9ecef; border-radius: 8px; padding: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; }
                    .profile-col h4 { margin: 0 0 8px 0; color: #198754; }
                    .profile-col p { margin: 4px 0; font-size: 13px; }
                    table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
                    th { background-color: #f1f3f5; padding: 12px 10px; font-weight: bold; text-align: left; border-bottom: 2px solid #dee2e6; font-size: 13px; text-transform: uppercase; }
                    .total-box { text-align: right; font-size: 18px; margin-top: 20px; padding-top: 15px; border-top: 2px solid #dee2e6; }
                    .footer-note { text-align: center; margin-top: 80px; font-size: 11px; color: #8c92ac; border-top: 1px solid #eee; padding-top: 15px; }
                    @media print {
                        .no-print { display: none; }
                        body { padding: 10px; }
                    }
                    .print-btn { background-color: #198754; color: white; border: none; padding: 10px 20px; font-weight: bold; border-radius: 4px; cursor: pointer; margin-bottom: 20px; font-size: 14px; }
                </style>
            </head>
            <body>
                <div class="no-print" style="text-align: right;">
                    <button class="print-btn" onclick="window.print();">Confirm Print / Save PDF</button>
                </div>
                
                <div class="header-container">
                    <div>
                        <h1 class="logo-title">☘️ BurialCMS Portal</h1>
                        <p style="margin: 4px 0 0 0; font-size: 12px; color: #666;">Burial Contribution Management System</p>
                    </div>
                    <div style="text-align: right;">
                        <h3 class="doc-title">Official Account Statement</h3>
                        <p style="margin: 4px 0 0 0; font-size: 12px; color: #888;">Generated: ${new Date().toLocaleDateString('en-KE', {day: 'numeric', month: 'long', year: 'numeric'})}</p>
                    </div>
                </div>

                <div class="profile-box">
                    <div class="profile-col">
                        <h4>Member Profile Details</h4>
                        <p><strong>Name:</strong> ${mockUserName}</p>
                        <p><strong>Phone Connection:</strong> ${mockPhone}</p>
                    </div>
                    <div class="profile-col" style="text-align: right;">
                        <p><strong>Membership ID:</strong> <span style="font-family: monospace; font-weight: bold; font-size: 14px; color: #198754;">${mockUserId}</span></p>
                        <p><strong>Account Status:</strong> <span style="color: #198754; font-weight: bold;">Active</span></p>
                    </div>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Transaction Date</th>
                            <th>M-Pesa Reference</th>
                            <th style="text-align: right;">Amount Paid</th>
                            <th style="text-align: center;">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRowsHTML}
                    </tbody>
                </table>

                <div class="total-box">
                    <strong>Total Accumulated Contributions:</strong> 
                    <span style="color: #198754; font-weight: bold; margin-left: 10px;">KES ${grandTotal.toLocaleString()}</span>
                </div>

                <div class="footer-note">
                    This is an official system-generated transaction record for BurialCMS.<br>
                    Thank you for keeping your membership active and supporting your community welfare network.
                </div>
            </body>
            </html>
        `;

        printWindow.document.write(printHTML);
        printWindow.document.close();
    };


    // ==========================================
    // --- ADMIN DASHBOARD BINDING (IN-MEMORY) ---
    // ==========================================

    // Initial mock transaction dataset for the admin view
    let adminTransactions = [
        { id: 1, member: "John Kamau", phone: "0712345678", amount: 500, type: "Registration", status: "Completed", date: "12 Jul 2026", reference: "RGF982741KL" },
        { id: 2, member: "Mary Wambui", phone: "0722111222", amount: 1500, type: "Contribution", status: "Completed", date: "14 Jul 2026", reference: "RGF883204KL" },
        { id: 3, member: "David Otieno", phone: "0733444555", amount: 500, type: "Registration", status: "Pending", date: "15 Jul 2026", reference: "RGF301948KL" },
        { id: 4, member: "Grace Kerr", phone: "0700888999", amount: 1000, type: "Contribution", status: "Pending", date: "15 Jul 2026", reference: "RGF110293KL" }
    ];

    // Selectors
    const adminTableBody = document.querySelector("#adminTransactionTable tbody");
    const totalCollectedBadge = document.getElementById("adminTotalCollected");
    const pendingCountBadge = document.getElementById("adminPendingCount");
    const activeMembersBadge = document.getElementById("adminActiveCount");
    const filterSelect = document.getElementById("adminStatusFilter");
    const addPaymentForm = document.getElementById("adminAddPaymentForm");

    // Helper: Safely format currency
    const formatKES = (num) => "KES " + num.toLocaleString();

    // 1. Core Render Function
    function renderAdminDashboard() {
        if (!adminTableBody) return; // Guard clause if we are not on the admin page

        // Filter transactions based on current selection
        const filterValue = filterSelect ? filterSelect.value : "All";
        const filteredData = adminTransactions.filter(tx => {
            if (filterValue === "All") return true;
            return tx.status === filterValue;
        });

        // Clear existing rows
        adminTableBody.innerHTML = "";

        // Build new rows
        filteredData.forEach(tx => {
            const statusBadgeClass = tx.status === "Completed" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning";
            
            // Generate Approve button ONLY for pending items
            const actionButton = tx.status === "Pending" 
                ? `<button class="btn btn-sm btn-outline-success py-0 px-2" onclick="approvePayment(${tx.id})"><i class="bi bi-check-lg"></i> Approve</button>` 
                : `<span class="text-muted"><i class="bi bi-shield-fill-check text-success"></i> Verified</span>`;

            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${tx.date}</td>
                <td>
                    <div class="fw-bold">${tx.member}</div>
                    <small class="text-muted">${tx.phone}</small>
                </td>
                <td><span class="badge bg-light text-dark font-monospace">${tx.reference}</span></td>
                <td><small class="text-uppercase fw-semibold text-muted">${tx.type}</small></td>
                <td class="fw-bold">KES ${tx.amount.toLocaleString()}</td>
                <td><span class="badge ${statusBadgeClass}">${tx.status}</span></td>
                <td>${actionButton}</td>
            `;
            adminTableBody.appendChild(row);
        });

        // Update Summary Metrics
        updateAdminMetrics();
    }

    // 2. Metric Calculation Update
    function updateAdminMetrics() {
        if (totalCollectedBadge) {
            const total = adminTransactions
                .filter(tx => tx.status === "Completed")
                .reduce((sum, tx) => sum + tx.amount, 0);
            totalCollectedBadge.innerText = formatKES(total);
        }

        if (pendingCountBadge) {
            const pendingCount = adminTransactions.filter(tx => tx.status === "Pending").length;
            pendingCountBadge.innerText = pendingCount;
        }

        if (activeMembersBadge) {
            // Count unique people who have at least one completed payment
            const uniqueCompletedMembers = [...new Set(
                adminTransactions
                    .filter(tx => tx.status === "Completed")
                    .map(tx => tx.member)
            )].length;
            activeMembersBadge.innerText = uniqueCompletedMembers;
        }
    }

    // 3. Global Scope Action: Approve a pending payment
    window.approvePayment = function (txId) {
        const tx = adminTransactions.find(t => t.id === txId);
        if (tx) {
            tx.status = "Completed";
            alert(`✅ Payment Reference ${tx.reference} has been successfully verified & approved.`);
            renderAdminDashboard();
        }
    };

    // 4. Manual Admin Payment Creation Simulation
    if (addPaymentForm) {
        addPaymentForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const member = document.getElementById("adminMemberName").value.trim();
            const phone = document.getElementById("adminMemberPhone").value.trim();
            const amount = parseInt(document.getElementById("adminAmount").value);
            const type = document.getElementById("adminPaymentType").value;

            if (!member || !phone || isNaN(amount) || amount <= 0) {
                alert("Please fill in all fields correctly.");
                return;
            }

            const mockRef = "RGF" + Math.floor(100000 + Math.random() * 900000) + "KL";
            const today = new Date().toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' });

            const newTx = {
                id: adminTransactions.length + 1,
                member: member,
                phone: phone,
                amount: amount,
                type: type,
                status: "Completed", // Manual admin entries are pre-approved/completed
                date: today,
                reference: mockRef
            };

            adminTransactions.unshift(newTx); // Insert at the beginning of the list
            renderAdminDashboard();

            // Close bootstrap modal dynamically if standard dismiss is not used
            const modalEl = document.getElementById("addPaymentModal");
            if (modalEl) {
                const modalInstance = bootstrap.Modal.getInstance(modalEl);
                if (modalInstance) modalInstance.hide();
            }

            addPaymentForm.reset();
            alert(`🎉 Success!\nAdded ${type} payment of KES ${amount.toLocaleString()} for ${member}.`);
        });
    }

    // 5. Event Listener: Filter Status Changes
    if (filterSelect) {
        filterSelect.addEventListener("change", renderAdminDashboard);
    }

    // Initial Trigger for Admin Page if it is currently loaded
    if (adminTableBody) {
        renderAdminDashboard();
    }

});