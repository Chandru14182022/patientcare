Feature: Patient Module

  @TC_PatientCare_001
  Scenario: Add Personal Data

    Given User launches patient application
    When User adds personal data
    Then Personal data should be saved successfully


  @TC_PatientCare_002
  Scenario: Update Patient Details

    Given User opens patient details
    When User updates patient details
    Then Patient details should be updated successfully


  @TC_PatientCare_003
  Scenario: Add Service

    Given User opens patient care page
    When User adds service
    Then Service should be added successfully


  @TC_PatientCare_004
  Scenario: Add Service Schedule

    Given User opens service schedule page
    When User adds service schedule
    Then Service schedule should be added successfully