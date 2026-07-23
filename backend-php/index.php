<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// Mock CRM pipeline data to simulate an external data source integration
$crm_metrics = array(
    "active_campaigns" => 12,
    "leads_synced_today" => 843,
    "last_sync_status" => "Completed",
    "integration_health" => "99.9%"
);

$response = array(
    "status" => "success",
    "service" => "Salesforce Data Pipeline (PHP Gateway)",
    "data" => $crm_metrics
);

echo json_encode($response);
?>
