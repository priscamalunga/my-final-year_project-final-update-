

package com.Ritco_HRMS.dto;

public class Sendresult {
    private int totalRecipients;
    private int emailSent;
    private int inAppSent;
    private int smsSent;
    private boolean success;
    private String message;

    public static Sendresult ok(int total, int email, int inApp, int sms) {
        Sendresult r = new Sendresult();
        r.totalRecipients = total;
        r.emailSent  = email;
        r.inAppSent  = inApp;
        r.smsSent    = sms;
        r.success    = true;
        r.message    = "Sent successfully";
        return r;
    }

    public static Sendresult error(String msg) {
        Sendresult r = new Sendresult();
        r.success = false;
        r.message = msg;
        return r;
    }

    // Getters
    public int getTotalRecipients() { return totalRecipients; }
    public int getEmailSent()       { return emailSent; }
    public int getInAppSent()       { return inAppSent; }
    public int getSmsSent()         { return smsSent; }
    public boolean isSuccess()      { return success; }
    public String getMessage()      { return message; }
}